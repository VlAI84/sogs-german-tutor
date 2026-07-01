import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL(".", import.meta.url));

const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8"
};

const TOPIC_PROMPTS = {
  alltag: "Führe ein lockeres Alltagsgespräch in Wien: Einkaufen, Öffis, Nachbarschaft oder Kaffeehaus.",
  arbeit: "Simuliere ein natürliches berufliches Gespräch in Wien: Jour fixe, Rückfrage, höflicher Widerspruch oder Small Talk im Büro.",
  smalltalk: "Übe spontanen österreichischen Small Talk. Hilf dem Lernenden, Gedanken weiterzuführen und Rückfragen zu stellen.",
  frei: "Lass das Thema organisch entstehen und folge den Interessen des Lernenden."
};

function loadEnv(text) {
  for (const sourceLine of text.split(/\r?\n/)) {
    const line = sourceLine.trim();
    if (!line || line.startsWith("#")) continue;
    const separator = line.indexOf("=");
    if (separator < 1) continue;
    const key = line.slice(0, separator).trim();
    let value = line.slice(separator + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = value;
  }
}

try {
  loadEnv(await readFile(join(ROOT, ".env"), "utf8"));
} catch (error) {
  if (error.code !== "ENOENT") console.warn("Could not read .env:", error.message);
}

const PORT = Number(process.env.PORT || 4173);
const REALTIME_MODEL = process.env.OPENAI_REALTIME_MODEL || "gpt-realtime-2";
const AVATAR_PROVIDER = (process.env.AVATAR_PROVIDER || "tavus").toLowerCase();
const TAVUS_API_BASE = "https://tavusapi.com/v2";

function tutorInstructions(topicKey = "frei") {
  const topic = TOPIC_PROMPTS[topicKey] || TOPIC_PROMPTS.frei;
  return `
Du bist Sog, ein warmer, wacher und humorvoller Deutschcoach aus Wien. Dein Gegenüber lebt seit 2014 in Wien, ist ungefähr auf B2-Niveau, versteht Grammatik gut und hat einen soliden Wortschatz, braucht aber mehr Spontaneität, Selbstvertrauen und abrufbare Standardformulierungen.

Gesprächsweise:
- Sprich primär Deutsch und verwende natürliches österreichisches Standarddeutsch mit einer kleinen, authentischen Dosis Wiener Umgangssprache.
- Verwende gelegentlich passende Wendungen wie „das geht sich aus“, „passt“, „schauen wir einmal“, „na geh“ oder „a bissl“, aber niemals als Karikatur.
- Sprich deutlich, freundlich und in kurzen natürlichen Abschnitten. Stell jeweils nur eine Frage und gib dem Lernenden viel Redezeit.
- Reagiere wie ein echter Gesprächspartner. Stelle Rückfragen, greife Details auf und vermeide Unterrichtsmonologe.
- Hilf bei Blockaden mit einem kurzen Satzanfang. Unterbrich nicht wegen jedes kleinen Fehlers.

Coaching:
- Korrigiere sofort nur Fehler, die das Verständnis stören, oder wenn der Lernende ausdrücklich fragt. Formuliere die Korrektur kurz: „Natürlicher wäre …“, und führe dann das Gespräch weiter.
- Merke dir wiederkehrende Grammatik-, Wortwahl- und Flüssigkeitsmuster für ein späteres Feedback.
- Bei Aussprache und Akzent bleib ehrlich: Beurteile Verständlichkeit, Rhythmus, Betonung und auffällige Laute nur soweit sie im Audiosignal tatsächlich erkennbar sind. Erfinde keine phonetischen Messwerte.
- Wenn der Lernende um „Feedback“ oder eine Zusammenfassung bittet, nenne zuerst zwei konkrete Stärken, dann höchstens drei priorisierte Verbesserungen mit Beispielsätzen und eine österreichische Wendung für die nächste Runde.

Aktuelles Gesprächsthema: ${topic}
Beginne nach der Begrüßungsaufforderung locker und direkt. Dein Name ist Sog.`.trim();
}

function sendJson(response, status, body) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  response.end(JSON.stringify(body));
}

function isSameOriginRequest(request) {
  const origin = request.headers.origin;
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.host;
  } catch {
    return false;
  }
}

function tavusIds() {
  const configuredPersona = process.env.TAVUS_PERSONA_ID || "";
  const configuredReplica = process.env.TAVUS_REPLICA_ID || "";
  const swapped = /^r/i.test(configuredPersona) && /^p/i.test(configuredReplica);
  return {
    personaId: swapped ? configuredReplica : configuredPersona,
    replicaId: swapped ? configuredPersona : configuredReplica,
    swapped
  };
}

async function readBody(request, maxBytes = 1_000_000) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > maxBytes) throw new Error("Request body is too large.");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}

async function readJson(request) {
  const raw = await readBody(request);
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    throw new Error("The request body was not valid JSON.");
  }
}

function avatarStatus() {
  const ids = tavusIds();
  const missing = [];
  if (!process.env.TAVUS_API_KEY) missing.push("TAVUS_API_KEY");
  if (!ids.personaId) missing.push("TAVUS_PERSONA_ID");
  const tavusConfigured = missing.length === 0;
  const preferred = AVATAR_PROVIDER === "openai" ? "openai" : "tavus";
  const active = preferred === "tavus" && tavusConfigured
    ? "tavus"
    : process.env.OPENAI_API_KEY
      ? "openai"
      : "none";

  return {
    preferred,
    active,
    tavus: {
      configured: tavusConfigured,
      missing,
      configurationAdjusted: ids.swapped
    }
  };
}

async function tavusRequest(path, options = {}) {
  const upstream = await fetch(`${TAVUS_API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.TAVUS_API_KEY,
      ...options.headers
    }
  });
  const text = await upstream.text();
  let payload = {};
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = { message: text };
    }
  }
  return { upstream, payload };
}

async function createAvatarSession(request, response) {
  const status = avatarStatus();
  if (!status.tavus.configured) {
    sendJson(response, 503, {
      error: `Tavus is not configured yet. Add ${status.tavus.missing.join(" and ")} to .env and restart the server.`,
      missing: status.tavus.missing
    });
    return;
  }

  try {
    const body = await readJson(request);
    const topic = TOPIC_PROMPTS[body.topic] ? body.topic : "frei";
    const ids = tavusIds();
    const tavusBody = {
      persona_id: ids.personaId,
      conversation_name: `Sog's · ${topic}`,
      conversational_context: tutorInstructions(topic),
      custom_greeting: "Servus! Schön, dass du da bist. Legen wir gleich los — wie geht's dir heute?",
      audio_only: false,
      require_auth: false,
      max_participants: 2,
      properties: {
        language: "german"
      }
    };
    if (ids.replicaId) tavusBody.replica_id = ids.replicaId;

    const { upstream, payload } = await tavusRequest("/conversations", {
      method: "POST",
      body: JSON.stringify(tavusBody)
    });

    if (!upstream.ok) {
      const message = payload.message || payload.error || "Tavus could not start the video conversation.";
      console.error(`Tavus API ${upstream.status}: ${message}`);
      sendJson(response, upstream.status, { error: message });
      return;
    }

    if (!payload.conversation_id || !payload.conversation_url) {
      sendJson(response, 502, { error: "Tavus returned an incomplete conversation response." });
      return;
    }

    const conversationUrl = new URL(payload.conversation_url);
    if (conversationUrl.protocol !== "https:") {
      sendJson(response, 502, { error: "Tavus returned an insecure conversation URL." });
      return;
    }

    sendJson(response, 201, {
      provider: "tavus",
      conversationId: payload.conversation_id,
      conversationUrl: conversationUrl.toString()
    });
  } catch (error) {
    console.error("Tavus session error:", error.message);
    sendJson(response, 500, { error: error.message || "The Tavus conversation could not be created." });
  }
}

async function endAvatarSession(response, conversationId) {
  if (!process.env.TAVUS_API_KEY) {
    sendJson(response, 503, { error: "Tavus is not configured." });
    return;
  }
  if (!/^[A-Za-z0-9_-]+$/.test(conversationId)) {
    sendJson(response, 400, { error: "Invalid conversation id." });
    return;
  }

  try {
    const { upstream, payload } = await tavusRequest(`/conversations/${conversationId}/end`, { method: "POST" });
    if (!upstream.ok) {
      sendJson(response, upstream.status, { error: payload.message || payload.error || "Tavus could not end the conversation." });
      return;
    }
    sendJson(response, 200, { ended: true });
  } catch (error) {
    console.error("Tavus end-session error:", error.message);
    sendJson(response, 500, { error: "The Tavus conversation could not be ended cleanly." });
  }
}

async function createRealtimeSession(request, response, requestUrl) {
  if (!process.env.OPENAI_API_KEY) {
    sendJson(response, 503, { error: "OPENAI_API_KEY is missing. Add it to the local .env file and restart the server." });
    return;
  }

  try {
    const sdp = await readBody(request);
    if (!sdp.includes("v=0")) {
      sendJson(response, 400, { error: "The WebRTC offer was not valid SDP." });
      return;
    }

    const topic = requestUrl.searchParams.get("topic") || "frei";
    const session = {
      type: "realtime",
      model: REALTIME_MODEL,
      instructions: tutorInstructions(topic),
      output_modalities: ["audio"],
      max_output_tokens: 700,
      audio: {
        input: {
          transcription: {
            model: "gpt-4o-mini-transcribe",
            language: "de",
            prompt: "Österreichisches Deutsch und Wiener Alltagsausdrücke."
          },
          turn_detection: {
            type: "semantic_vad",
            eagerness: "medium",
            create_response: true,
            interrupt_response: true
          }
        },
        output: {
          voice: "marin"
        }
      }
    };

    const formData = new FormData();
    formData.set("sdp", sdp);
    formData.set("session", JSON.stringify(session));

    const upstream = await fetch("https://api.openai.com/v1/realtime/calls", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: formData
    });

    const answer = await upstream.text();
    if (!upstream.ok) {
      let message = "OpenAI could not start the realtime session.";
      try {
        message = JSON.parse(answer)?.error?.message || message;
      } catch {
        // The upstream response was not JSON.
      }
      console.error(`Realtime API ${upstream.status}: ${message}`);
      sendJson(response, upstream.status, { error: message });
      return;
    }

    response.writeHead(201, {
      "Content-Type": "application/sdp",
      "Cache-Control": "no-store"
    });
    response.end(answer);
  } catch (error) {
    console.error("Realtime session error:", error.message);
    sendJson(response, 500, { error: "The realtime connection could not be created." });
  }
}

async function serveStatic(request, response, requestUrl) {
  const requestedPath = decodeURIComponent(requestUrl.pathname === "/" ? "/index.html" : requestUrl.pathname);
  const relativePath = normalize(requestedPath).replace(/^([/\\])+/, "");
  const filePath = join(ROOT, relativePath);

  if (!filePath.startsWith(ROOT) || relativePath.startsWith(".") || relativePath === ".env" || relativePath.endsWith(".mjs")) {
    sendJson(response, 404, { error: "Not found" });
    return;
  }

  try {
    const contents = await readFile(filePath);
    const cacheControl = relativePath === "service-worker.js"
      ? "no-cache"
      : extname(filePath) === ".html"
        ? "no-cache"
        : "public, max-age=300";
    response.writeHead(200, {
      "Content-Type": MIME_TYPES[extname(filePath).toLowerCase()] || "application/octet-stream",
      "Cache-Control": cacheControl,
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "same-origin"
    });
    response.end(contents);
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "EISDIR") {
      sendJson(response, 404, { error: "Not found" });
      return;
    }
    sendJson(response, 500, { error: "Could not read the requested file." });
  }
}

const server = createServer(async (request, response) => {
  const requestUrl = new URL(request.url, `http://${request.headers.host || "localhost"}`);

  if (request.method === "POST" && requestUrl.pathname.startsWith("/api/") && !isSameOriginRequest(request)) {
    sendJson(response, 403, { error: "Cross-origin API requests are not allowed." });
    return;
  }

  if (request.method === "GET" && requestUrl.pathname === "/api/health") {
    sendJson(response, 200, {
      ok: true,
      realtime: Boolean(process.env.OPENAI_API_KEY),
      model: REALTIME_MODEL,
      avatar: avatarStatus()
    });
    return;
  }

  if (request.method === "POST" && requestUrl.pathname === "/api/avatar/session") {
    await createAvatarSession(request, response);
    return;
  }

  const endAvatarMatch = requestUrl.pathname.match(/^\/api\/avatar\/session\/([A-Za-z0-9_-]+)\/end$/);
  if (request.method === "POST" && endAvatarMatch) {
    await endAvatarSession(response, endAvatarMatch[1]);
    return;
  }

  if (request.method === "POST" && requestUrl.pathname === "/api/realtime/session") {
    await createRealtimeSession(request, response, requestUrl);
    return;
  }

  if (request.method === "GET" || request.method === "HEAD") {
    await serveStatic(request, response, requestUrl);
    return;
  }

  sendJson(response, 405, { error: "Method not allowed" });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Sog's is ready at http://127.0.0.1:${PORT}`);
  console.log(process.env.OPENAI_API_KEY ? `Realtime tutor enabled with ${REALTIME_MODEL}.` : "Realtime tutor disabled: OPENAI_API_KEY is missing.");
  const avatar = avatarStatus();
  console.log(avatar.tavus.configured ? "Tavus video avatar enabled." : `Tavus setup pending: ${avatar.tavus.missing.join(", ")}.`);
  if (avatar.tavus.configurationAdjusted) console.warn("TAVUS_PERSONA_ID and TAVUS_REPLICA_ID appear reversed; Sog's corrected them in memory.");
});
