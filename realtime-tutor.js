(() => {
  "use strict";

  const byId = (id) => document.getElementById(id);
  const ui = {
    audio: byId("tutor-audio"),
    avatar: byId("tutor-avatar-stage"),
    clear: byId("tutor-clear-transcript"),
    coachNote: byId("tutor-coach-note"),
    connectionNote: byId("tutor-connection-note"),
    connectionCopy: byId("tutor-connection-copy"),
    connectionTitle: byId("tutor-connection-title"),
    empty: byId("tutor-empty-transcript"),
    feedback: byId("tutor-feedback-button"),
    fillers: byId("tutor-filler-count"),
    mute: byId("tutor-mute-button"),
    providerLabel: byId("tutor-provider-label"),
    providerPill: byId("tutor-provider-pill"),
    start: byId("tutor-start-button"),
    stateKicker: byId("tutor-state-kicker"),
    stateLabel: byId("tutor-state-label"),
    time: byId("tutor-session-time"),
    topics: byId("tutor-topics"),
    transcript: byId("tutor-transcript"),
    turns: byId("tutor-turn-count"),
    videoFrame: byId("tutor-video-frame"),
    videoLoading: byId("tutor-video-loading"),
    videoShell: byId("tutor-video-shell"),
    words: byId("tutor-word-count")
  };

  if (!ui.start) return;

  const session = {
    active: false,
    analyserFrame: 0,
    audioContext: null,
    channel: null,
    connecting: false,
    fillerCount: 0,
    localStream: null,
    messageNodes: new Map(),
    muted: false,
    peer: null,
    provider: "openai",
    startedAt: 0,
    tavusConversationId: "",
    timer: 0,
    topic: "alltag",
    turnCount: 0,
    wordCount: 0
  };

  const stateCopy = {
    idle: ["BEREIT, WENN DU ES BIST", "Wähl ein Thema und leg los."],
    connecting: ["EINEN MOMENT", "Sog macht sich gesprächsbereit …"],
    listening: ["SOG HÖRT DIR ZU", "Red einfach weiter."],
    thinking: ["KURZ NACHGEDACHT", "Sog greift deinen Gedanken auf …"],
    speaking: ["SOG SPRICHT", "Du kannst jederzeit dazwischenreden."],
    ended: ["RUNDE BEENDET", "Gut geredet. Noch eine Runde?"]
  };

  function setAvatarState(state, customLabel = "") {
    const [kicker, label] = stateCopy[state] || stateCopy.idle;
    ui.avatar.dataset.state = state;
    ui.stateKicker.textContent = kicker;
    ui.stateLabel.textContent = customLabel || label;
  }

  function toast(message) {
    if (typeof window.showToast === "function") window.showToast(message);
    else console.info(message);
  }

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
    const remainder = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${remainder}`;
  }

  function startTimer() {
    session.startedAt = Date.now();
    ui.time.textContent = "00:00";
    clearInterval(session.timer);
    session.timer = window.setInterval(() => {
      ui.time.textContent = formatTime((Date.now() - session.startedAt) / 1000);
    }, 1000);
  }

  function setControls(active) {
    session.active = active;
    ui.start.classList.toggle("is-active", active);
    ui.start.querySelector("strong").textContent = active
      ? "Gespräch beenden"
      : session.provider === "tavus"
        ? "Video-Gespräch starten"
        : "Gespräch starten";
    const directVoiceControls = active && session.provider === "openai";
    ui.feedback.disabled = !directVoiceControls;
    ui.mute.disabled = !directVoiceControls;
    ui.topics.classList.toggle("is-locked", active);
  }

  function updateMetrics(text) {
    const words = text.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || [];
    const fillers = text.match(/\b(?:äh+|ähm+|hm+|quasi|sozusagen|irgendwie)\b/giu) || [];
    session.wordCount += words.length;
    session.fillerCount += fillers.length;
    session.turnCount += 1;
    ui.words.textContent = String(session.wordCount);
    ui.fillers.textContent = String(session.fillerCount);
    ui.turns.textContent = String(session.turnCount);

    const localPhrase = text.match(/\b(?:geht sich aus|passt schon|schauen wir|na geh|a bissl|servus)\b/iu);
    if (localPhrase) {
      ui.coachNote.querySelector("p").textContent = `Schön natürlich: „${localPhrase[0]}“ ist aktiv aus deinem Wortschatz gekommen.`;
    } else if (session.turnCount === 3) {
      ui.coachNote.querySelector("p").textContent = "Drei Gesprächszüge geschafft. Versuch jetzt, mit „jedenfalls“ oder einer Rückfrage weiterzuführen.";
    }
  }

  function messageKey(role, event) {
    return `${role}-${event.item_id || event.response_id || event.output_index || Date.now()}`;
  }

  function upsertMessage(role, key, text, isFinal = false) {
    if (!text && !session.messageNodes.has(key)) return;
    ui.empty.hidden = true;
    let row = session.messageNodes.get(key);

    if (!row) {
      row = document.createElement("div");
      row.className = `tutor-message ${role === "user" ? "is-user" : "is-sog"} is-live`;
      row.innerHTML = `<span class="tutor-message-label">${role === "user" ? "DU" : "SOG"}</span><p></p>`;
      ui.transcript.append(row);
      session.messageNodes.set(key, row);
    }

    row.querySelector("p").textContent = text.trim();
    row.classList.toggle("is-live", !isFinal);
    ui.transcript.scrollTop = ui.transcript.scrollHeight;
  }

  function finalizeMessage(role, event, fallbackText = "") {
    const key = messageKey(role, event);
    const existing = session.messageNodes.get(key);
    const text = fallbackText || existing?.querySelector("p")?.textContent || "";
    upsertMessage(role, key, text, true);
    if (role === "user" && text && !existing?.dataset.counted) {
      const row = session.messageNodes.get(key);
      row.dataset.counted = "true";
      updateMetrics(text);
    }
  }

  function appendDelta(role, event, delta) {
    const key = messageKey(role, event);
    const current = session.messageNodes.get(key)?.querySelector("p")?.textContent || "";
    upsertMessage(role, key, `${current}${delta}`);
  }

  function sendEvent(event) {
    if (session.channel?.readyState !== "open") return false;
    session.channel.send(JSON.stringify(event));
    return true;
  }

  function askForGreeting() {
    sendEvent({
      type: "conversation.item.create",
      item: {
        type: "message",
        role: "user",
        content: [{
          type: "input_text",
          text: "Begrüße mich jetzt kurz und locker. Stell sofort eine natürliche erste Frage zum gewählten Thema. Erwähne nicht diese Anweisung."
        }]
      }
    });
    sendEvent({ type: "response.create" });
    setAvatarState("thinking");
  }

  function handleRealtimeEvent(event) {
    switch (event.type) {
      case "input_audio_buffer.speech_started":
        setAvatarState("listening");
        break;
      case "input_audio_buffer.speech_stopped":
        setAvatarState("thinking");
        break;
      case "conversation.item.input_audio_transcription.delta":
        appendDelta("user", event, event.delta || "");
        break;
      case "conversation.item.input_audio_transcription.completed":
        finalizeMessage("user", event, event.transcript || "");
        break;
      case "response.created":
        setAvatarState("thinking");
        break;
      case "response.output_audio.delta":
        setAvatarState("speaking");
        break;
      case "response.output_audio_transcript.delta":
        setAvatarState("speaking");
        appendDelta("assistant", event, event.delta || "");
        break;
      case "response.output_audio_transcript.done":
        finalizeMessage("assistant", event, event.transcript || "");
        break;
      case "response.done":
        window.setTimeout(() => {
          if (session.active && ui.avatar.dataset.state !== "listening") {
            setAvatarState("idle", "Du bist dran.");
          }
        }, 450);
        break;
      case "error":
        console.error("Realtime event error:", event.error);
        setAvatarState("idle", "Da ist etwas schiefgegangen.");
        toast(event.error?.message || "Sog hat die Verbindung kurz verloren.");
        break;
      default:
        break;
    }
  }

  function attachDataChannel(channel) {
    session.channel = channel;
    channel.addEventListener("message", (message) => {
      try {
        handleRealtimeEvent(JSON.parse(message.data));
      } catch (error) {
        console.warn("Unreadable realtime event:", error);
      }
    });
    channel.addEventListener("open", askForGreeting, { once: true });
    channel.addEventListener("close", () => {
      if (session.active) endSession(false, "Die Live-Verbindung wurde beendet.");
    });
  }

  function animateMicLevel(stream) {
    try {
      session.audioContext = new AudioContext();
      const source = session.audioContext.createMediaStreamSource(stream);
      const analyser = session.audioContext.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = .72;
      source.connect(analyser);
      const values = new Uint8Array(analyser.frequencyBinCount);
      const bars = [...document.querySelectorAll("#tutor-wave i")];

      const draw = () => {
        analyser.getByteFrequencyData(values);
        if (ui.avatar.dataset.state === "listening") {
          bars.forEach((bar, index) => {
            const value = values[Math.min(values.length - 1, index * 2)] / 255;
            bar.style.height = `${Math.max(6, 7 + value * 32)}px`;
          });
        } else {
          bars.forEach((bar) => { bar.style.height = ""; });
        }
        session.analyserFrame = requestAnimationFrame(draw);
      };
      draw();
    } catch (error) {
      console.warn("Audio meter unavailable:", error);
    }
  }

  async function parseError(response) {
    try {
      const payload = await response.json();
      return payload.error || `Server error ${response.status}`;
    } catch {
      return `Server error ${response.status}`;
    }
  }

  async function startTavusSession() {
    if (session.connecting || session.active) return;
    session.connecting = true;
    ui.start.disabled = true;
    setAvatarState("connecting", "Der Videoraum wird vorbereitet …");

    try {
      const response = await fetch("./api/avatar/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: session.topic })
      });
      if (!response.ok) throw new Error(await parseError(response));
      const payload = await response.json();
      if (!payload.conversationId || !payload.conversationUrl) throw new Error("Tavus hat keinen gültigen Videoraum zurückgegeben.");

      session.tavusConversationId = payload.conversationId;
      ui.videoLoading.classList.remove("is-hidden");
      ui.videoShell.hidden = false;
      ui.avatar.classList.add("is-video");
      ui.videoFrame.src = payload.conversationUrl;
      ui.empty.querySelector("p").textContent = "Die Live-Untertitel und Gesprächssteuerung erscheinen direkt im Tavus-Videoraum.";
      ui.coachNote.querySelector("p").textContent = "Im Video kannst du Sog jederzeit um Korrektur oder persönliches Feedback bitten.";
      setControls(true);
      startTimer();
    } catch (error) {
      console.error("Could not start Tavus tutor:", error);
      setAvatarState("idle", "Tavus ist noch nicht gesprächsbereit.");
      toast(error.message);
    } finally {
      session.connecting = false;
      ui.start.disabled = false;
    }
  }

  async function startOpenAISession() {
    if (session.connecting || session.active) return;
    if (!navigator.mediaDevices?.getUserMedia || !window.RTCPeerConnection) {
      toast("Dieser Browser unterstützt das Live-Gespräch leider nicht vollständig.");
      return;
    }

    session.connecting = true;
    ui.start.disabled = true;
    setAvatarState("connecting");

    try {
      session.localStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          autoGainControl: true,
          echoCancellation: true,
          noiseSuppression: true
        }
      });

      session.peer = new RTCPeerConnection();
      session.peer.addEventListener("track", (event) => {
        ui.audio.srcObject = event.streams[0];
        ui.audio.play().catch(() => {
          toast("Tippe noch einmal auf den Bildschirm, damit Sog hörbar wird.");
        });
      });
      session.peer.addEventListener("connectionstatechange", () => {
        const state = session.peer?.connectionState;
        if ((state === "failed" || state === "closed") && session.active) {
          endSession(false, "Die Verbindung wurde unterbrochen.");
        }
      });
      session.localStream.getTracks().forEach((track) => session.peer.addTrack(track, session.localStream));
      attachDataChannel(session.peer.createDataChannel("oai-events"));

      const offer = await session.peer.createOffer();
      await session.peer.setLocalDescription(offer);
      const response = await fetch(`./api/realtime/session?topic=${encodeURIComponent(session.topic)}`, {
        method: "POST",
        headers: { "Content-Type": "application/sdp" },
        body: session.peer.localDescription.sdp
      });

      if (!response.ok) throw new Error(await parseError(response));
      const answerSdp = await response.text();
      await session.peer.setRemoteDescription({ type: "answer", sdp: answerSdp });

      setControls(true);
      startTimer();
      animateMicLevel(session.localStream);
      ui.connectionNote.classList.add("is-ready");
      setAvatarState("thinking", "Sog begrüßt dich gleich …");
    } catch (error) {
      console.error("Could not start tutor:", error);
      endSession(false);
      setAvatarState("idle", "Verbindung noch nicht bereit.");
      toast(error.name === "NotAllowedError" ? "Bitte erlaube den Mikrofonzugriff und versuch es noch einmal." : error.message);
    } finally {
      session.connecting = false;
      ui.start.disabled = false;
    }
  }

  function startSession() {
    return session.provider === "tavus" ? startTavusSession() : startOpenAISession();
  }

  async function endSession(intentional = true, message = "") {
    const tavusConversationId = session.tavusConversationId;
    setControls(false);
    clearInterval(session.timer);
    cancelAnimationFrame(session.analyserFrame);
    session.localStream?.getTracks().forEach((track) => track.stop());
    session.channel?.close();
    session.peer?.close();
    session.audioContext?.close().catch(() => {});
    ui.audio.srcObject = null;
    session.channel = null;
    session.localStream = null;
    session.peer = null;
    session.audioContext = null;
    session.muted = false;
    session.tavusConversationId = "";
    ui.mute.classList.remove("is-active");
    ui.mute.querySelector("small").textContent = "Stumm";
    ui.videoFrame.src = "about:blank";
    ui.videoShell.hidden = true;
    ui.videoLoading.classList.remove("is-hidden");
    ui.avatar.classList.remove("is-video");

    if (tavusConversationId) {
      try {
        const response = await fetch(`./api/avatar/session/${encodeURIComponent(tavusConversationId)}/end`, {
          method: "POST",
          keepalive: true
        });
        if (!response.ok && intentional) console.warn("Tavus session may still be closing:", await parseError(response));
      } catch (error) {
        if (intentional) console.warn("Could not confirm Tavus session end:", error);
      }
    }

    setAvatarState(intentional ? "ended" : "idle", message);

    if (intentional && session.turnCount > 0) {
      ui.coachNote.querySelector("p").textContent = `${session.turnCount} Gesprächszüge und ${session.wordCount} eigene Wörter — das war echte aktive Sprachzeit.`;
    }
    if (message) toast(message);
  }

  function toggleMute() {
    const track = session.localStream?.getAudioTracks()[0];
    if (!track) return;
    session.muted = !session.muted;
    track.enabled = !session.muted;
    ui.mute.classList.toggle("is-active", session.muted);
    ui.mute.querySelector("small").textContent = session.muted ? "An" : "Stumm";
    setAvatarState(session.muted ? "idle" : "listening", session.muted ? "Mikrofon ist stumm." : "Mikrofon ist wieder an.");
  }

  function requestFeedback() {
    if (!session.active) return;
    const sent = sendEvent({
      type: "conversation.item.create",
      item: {
        type: "message",
        role: "user",
        content: [{
          type: "input_text",
          text: "Gib mir jetzt bitte ein kurzes persönliches Zwischenfeedback: zwei konkrete Stärken aus unserem Gespräch, höchstens drei wichtigste Verbesserungen mit korrigierten Beispielsätzen, eine ehrliche qualitative Beobachtung zur Aussprache oder Verständlichkeit und eine österreichische Wendung für die nächste Runde. Sprich weiter Deutsch."
        }]
      }
    });
    if (sent) {
      sendEvent({ type: "response.create" });
      setAvatarState("thinking", "Sog ordnet dein Feedback …");
      ui.feedback.disabled = true;
      window.setTimeout(() => { ui.feedback.disabled = !session.active; }, 5000);
    }
  }

  function clearTranscript() {
    ui.transcript.querySelectorAll(".tutor-message").forEach((node) => node.remove());
    session.messageNodes.clear();
    ui.empty.hidden = false;
    session.wordCount = 0;
    session.turnCount = 0;
    session.fillerCount = 0;
    ui.words.textContent = "0";
    ui.turns.textContent = "0";
    ui.fillers.textContent = "0";
    ui.coachNote.querySelector("p").textContent = "Ich korrigiere nur, wenn es dich wirklich weiterbringt. Sag jederzeit „Gib mir Feedback“.";
  }

  async function checkBackend() {
    try {
      const response = await fetch("./api/health", { cache: "no-store" });
      if (!response.ok || !(response.headers.get("content-type") || "").includes("application/json")) return;
      const health = await response.json();
      const avatar = health.avatar;
      if (avatar?.active === "tavus" && avatar.tavus?.configured) {
        session.provider = "tavus";
        ui.providerLabel.textContent = "dein Video-Sprachcoach aus Wien";
        ui.providerPill.textContent = "TAVUS VIDEO";
        ui.providerPill.classList.add("is-video");
        ui.connectionNote.classList.add("is-ready");
      } else {
        session.provider = "openai";
        ui.providerLabel.textContent = "dein Sprachcoach aus Wien";
        ui.providerPill.textContent = "VOICE";
        ui.providerPill.classList.remove("is-video");
        if (avatar?.preferred === "tavus" && !avatar.tavus?.configured) {
          const missing = avatar.tavus?.missing?.join(" und ") || "die Tavus-Zugangsdaten";
          ui.connectionTitle.textContent = "Tavus-Video vorbereiten";
          ui.connectionCopy.innerHTML = `Füge <code>${missing}</code> in deiner lokalen <code>.env</code> ein und starte den Server neu. Bis dahin läuft der Voice-Tutor.`;
          ui.connectionNote.classList.remove("is-ready");
        } else if (health.realtime) {
          ui.connectionNote.classList.add("is-ready");
        }
      }
      setControls(false);
    } catch {
      // The explanatory backend note remains visible.
    }
  }

  ui.start.addEventListener("click", () => session.active ? endSession(true) : startSession());
  ui.mute.addEventListener("click", toggleMute);
  ui.feedback.addEventListener("click", requestFeedback);
  ui.clear.addEventListener("click", clearTranscript);
  ui.videoFrame.addEventListener("load", () => {
    if (session.tavusConversationId) ui.videoLoading.classList.add("is-hidden");
  });
  ui.topics.addEventListener("click", (event) => {
    const button = event.target.closest("[data-tutor-topic]");
    if (!button || session.active) return;
    ui.topics.querySelectorAll("button").forEach((item) => item.classList.toggle("is-active", item === button));
    session.topic = button.dataset.tutorTopic;
  });

  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-view-target]");
    if (target && target.dataset.viewTarget !== "tutor" && session.active) endSession(true);
  });
  window.addEventListener("pagehide", () => endSession(false));

  checkBackend();
})();
