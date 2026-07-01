const scenarios = {
  wuerstelstand: {
    title: "Beim Würstelstand",
    goal: "Bestellen & locker reagieren",
    icon: "♨",
    speaker: "Michi · Würstelstand",
    avatar: "M",
    prompts: [
      {
        text: "Grüß dich! Was darf’s sein?",
        hint: "Antworte in einem ganzen Satz und häng gleich eine kleine Ergänzung an.",
        standard: "Grüß dich! Für mich bitte eine Käsekrainer mit Kren — und eine Semmel dazu, wenn’s geht.",
        local: "Servus! Für mich bitte a Käsekrainer mit Kren — und a Semmel dazu, wenn’s geht.",
        coach: "Starte direkt mit deiner Bestellung. „Für mich bitte …“ ist ein fertiger Baustein, den du nicht erst im Kopf bauen musst."
      },
      {
        text: "Mit Senf oder Kren?",
        hint: "Entscheide sofort. Ein freundliches Detail macht die Antwort natürlicher.",
        standard: "Mit Kren, bitte — aber nicht zu viel. Danke!",
        local: "Mit Kren, bitte — aber ned zu viel. Danke dir!",
        coach: "Kurz ist hier völlig natürlich. Mit „aber nicht zu viel“ klingt deine Antwort spontan statt auswendig gelernt."
      },
      {
        text: "Darf’s sonst noch etwas sein?",
        hint: "Lehne freundlich ab und schließ die Bestellung ab.",
        standard: "Nein danke, das war’s schon. Kann ich mit Karte zahlen?",
        local: "Na danke, das war’s schon. Geht Kartenzahlung eh?",
        coach: "Sehr alltagstauglich: „Das war’s schon“ schließt freundlich ab. Eine Rückfrage hält den Gesprächsfluss am Laufen."
      },
      {
        text: "Und, schmeckt’s?",
        hint: "Reagiere positiv und sag kurz, warum.",
        standard: "Ja, sehr gut! Genau richtig scharf — da komme ich sicher wieder.",
        local: "Ja, ur gut! Genau richtig scharf — da komm ich sicher wieder.",
        coach: "Eine Mini-Begründung nach deinem Ja gibt dir sofort mehr Gesprächsraum. Das ist ein starker Fluency-Trick."
      }
    ]
  },
  nachbarin: {
    title: "Im Stiegenhaus",
    goal: "Small Talk weiterführen",
    icon: "⌂",
    speaker: "Frau Huber · Nachbarin",
    avatar: "H",
    prompts: [
      {
        text: "Grüß Sie! Na, alles gut? Man sieht Sie ja kaum noch.",
        hint: "Gib eine echte, aber kurze Antwort und frag zurück.",
        standard: "Grüß Sie! Ja, danke, bei mir ist gerade viel los. Und bei Ihnen, alles in Ordnung?",
        local: "Grüß Sie! Ja eh, bei mir ist grad viel los. Und bei Ihnen, alles gut?",
        coach: "„Bei mir ist gerade viel los“ ist offen genug für Small Talk, ohne dass du eine lange Geschichte erzählen musst."
      },
      {
        text: "Im Haus ist es momentan ziemlich laut, oder?",
        hint: "Stimm zu oder widersprich vorsichtig — und ergänze eine Beobachtung.",
        standard: "Ja, das ist mir auch aufgefallen. Vor allem am Abend hört man die Baustelle noch ziemlich stark.",
        local: "Ja, ist mir eh auch aufgefallen. Vor allem am Abend hört man die Baustelle noch ziemlich stark.",
        coach: "Mit „Das ist mir auch aufgefallen“ gewinnst du Zeit und signalisierst gleichzeitig, dass du zuhörst."
      },
      {
        text: "Wissen Sie zufällig, wann der Biomüll abgeholt wird?",
        hint: "Wenn du es nicht weißt: Sag das gelassen und biete eine Lösung an.",
        standard: "Leider nicht genau. Ich kann aber unten beim Aushang nachschauen und Ihnen dann Bescheid geben.",
        local: "Leider ned genau. Ich schau aber unten beim Aushang nach und geb Ihnen dann Bescheid.",
        coach: "Nichtwissen ist kein Gesprächsstopp. „Ich weiß es nicht genau, aber …“ hält dich handlungsfähig und flüssig."
      },
      {
        text: "Na gut, dann noch einen schönen Abend!",
        hint: "Verabschiede dich warm, aber kurz.",
        standard: "Danke, Ihnen auch! Und falls ich wegen der Abholung etwas sehe, sage ich Ihnen Bescheid.",
        local: "Danke, gleichfalls! Und wenn ich wegen der Abholung was seh, sag ich Ihnen Bescheid.",
        coach: "„Gleichfalls“ ist ein kompakter, natürlicher Antwortbaustein. Der Rückbezug zeigt Aufmerksamkeit."
      }
    ]
  },
  arbeit: {
    title: "Im Jour fixe",
    goal: "Spontan & souverän reagieren",
    icon: "↗",
    speaker: "Lea · Teamlead",
    avatar: "L",
    prompts: [
      {
        text: "Kannst du uns kurz sagen, wo wir beim Projekt stehen?",
        hint: "Strukturiere spontan: Stand — Problem — nächster Schritt.",
        standard: "Gerne. Der erste Teil ist fertig, beim zweiten fehlt uns noch die Freigabe. Sobald sie da ist, können wir abschließen.",
        local: "Gerne. Der erste Teil ist fertig, beim zweiten fehlt uns noch die Freigabe. Dann geht sich der Abschluss diese Woche aus.",
        coach: "Nutze die Dreierstruktur: erledigt, offen, nächster Schritt. Sie gibt dir Halt, ohne dass du einen perfekten Satz planen musst."
      },
      {
        text: "Das schaffen wir bis morgen, oder?",
        hint: "Widersprich höflich. Sag klar, was realistisch ist.",
        standard: "Ich fürchte, bis morgen wird es knapp. Bis Donnerstag ist es realistisch, wenn wir heute die Freigabe bekommen.",
        local: "Ich fürcht, bis morgen geht sich das nicht ganz aus. Donnerstag wär realistisch, wenn die Freigabe heute kommt.",
        coach: "„Ich fürchte …“ federt den Widerspruch ab. Danach nennst du sofort eine machbare Alternative — klar und professionell."
      },
      {
        text: "Ich sehe den Punkt noch nicht ganz. Was bringt uns das?",
        hint: "Gewinn kurz Zeit, dann formuliere einen Nutzen in einem Satz.",
        standard: "Der wichtigste Vorteil ist, dass wir Rückfragen früher erkennen. Dadurch sparen wir später mehrere Korrekturschleifen.",
        local: "Der Hauptvorteil ist, dass wir Rückfragen früher sehen. Damit ersparen wir uns später ein paar Korrekturschleifen.",
        coach: "Der Start „Der wichtigste Vorteil ist …“ bringt dich ohne Umweg zur Aussage. Ein guter Baustein für Meetings."
      },
      {
        text: "Gut. Wer übernimmt jetzt den nächsten Schritt?",
        hint: "Übernimm Verantwortung oder delegiere eindeutig.",
        standard: "Ich übernehme die Abstimmung und schicke bis Mittag ein Update. Könntest du parallel die Freigabe klären?",
        local: "Ich übernehm die Abstimmung und schick bis Mittag ein Update. Könntest du inzwischen die Freigabe klären?",
        coach: "Zwei klare Verben machen dich souverän: „Ich übernehme … und schicke …“. Die anschließende Bitte ist konkret."
      }
    ]
  },
  heuriger: {
    title: "Beim Heurigen",
    goal: "Locker erzählen & mitreden",
    icon: "♬",
    speaker: "Thomas · Bekannter",
    avatar: "T",
    prompts: [
      {
        text: "Setzt’s euch her! Was trinkst denn?",
        hint: "Bestell locker und reagier auf die Einladung.",
        standard: "Danke, gern! Für mich bitte einen weißen Spritzer, aber zuerst ein Glas Wasser.",
        local: "Danke, gern! Für mich bitte an weißen Spritzer — aber zuerst a Glasl Wasser.",
        coach: "Du musst Dialekt nicht imitieren. Ein paar häufige Formen wie „an Spritzer“ reichen für lokale Sprachfarbe."
      },
      {
        text: "Und, wie taugt dir Wien nach all den Jahren?",
        hint: "Antworte mit Meinung, Beispiel und einer kleinen Einschränkung.",
        standard: "Sehr gut. Ich mag besonders, dass die Stadt groß und trotzdem gemütlich ist. Nur mit dem Wind werde ich nie warm.",
        local: "Ur gut. Ich mag, dass Wien groß und trotzdem gemütlich ist. Nur mit dem Wind werd ich nimmer warm.",
        coach: "Meinung plus konkretes Detail klingt sofort lebendig. Die kleine Pointe am Ende lädt dein Gegenüber zum Reagieren ein."
      },
      {
        text: "Was war dein größter Kulturschock hier?",
        hint: "Erzähl eine Mini-Geschichte: damals — Überraschung — heute.",
        standard: "Am Anfang hat mich überrascht, wie direkt manche Leute wirken. Später habe ich gemerkt, dass oft einfach ein trockener Schmäh dahintersteckt.",
        local: "Am Anfang hat mich die direkte Art überrascht. Später hab ich kapiert: Oft ist das einfach der Wiener Schmäh.",
        coach: "„Am Anfang … später …“ ist ein fertiges Erzählgerüst. Damit kommen auch längere Antworten ohne Denkstau ins Rollen."
      },
      {
        text: "Gemma noch auf ein Achterl?",
        hint: "Sag ja oder nein — freundlich und eindeutig.",
        standard: "Eines geht noch, aber dann mache ich mich wirklich auf den Weg. Morgen muss ich früh raus.",
        local: "Eins geht noch, aber dann mach ich mich wirklich auf den Weg. Morgen muss ich zeitig raus.",
        coach: "„Eines geht noch“ ist die natürliche Sofortantwort. Danach kannst du mit „aber dann …“ freundlich eine Grenze setzen."
      }
    ]
  },
  rapid: {
    title: "60-Sekunden-Warm-up",
    goal: "Reagieren, bevor der Kopf bremst",
    icon: "⚡",
    speaker: "Sog’s · Schnellrunde",
    avatar: "S",
    prompts: [
      {
        text: "Was machst du dieses Wochenende?",
        hint: "Los — zwei Sätze, ohne sie vorher zu planen.",
        standard: "Am Samstag treffe ich Freunde, und am Sonntag möchte ich einfach ausschlafen. Wenn das Wetter passt, gehe ich noch spazieren.",
        local: "Am Samstag treff ich Freunde, und Sonntag schlaf ich einfach aus. Wenn’s Wetter passt, geh ich noch spazieren.",
        coach: "Einfach anfangen. Der zweite Gedanke darf erst entstehen, während du den ersten aussprichst."
      },
      {
        text: "Die U-Bahn bleibt stehen. Was sagst du zu der Person neben dir?",
        hint: "Ein spontaner Kommentar reicht — dann eine Frage.",
        standard: "Na super, genau heute. Wissen Sie zufällig, ob das öfter passiert?",
        local: "Na servas, genau heute. Wissen S’ zufällig, ob das öfter passiert?",
        coach: "Situationskommentar plus Rückfrage: Das ist die einfachste Formel für spontanen Small Talk."
      },
      {
        text: "Eine Kollegin fragt: Geht sich das bis heute Nachmittag aus?",
        hint: "Antworte klar und nenne eine Bedingung.",
        standard: "Ja, das geht sich aus, wenn ich die Zahlen bis zwölf bekomme. Sonst wird es eher morgen Vormittag.",
        local: "Ja, geht sich aus, wenn ich die Zahlen bis zwölf krieg. Sonst wird’s eher morgen Vormittag.",
        coach: "Mit „wenn“ baust du schnell eine realistische Bedingung ein — das klingt klar und professionell."
      },
      {
        text: "Du kommst zehn Minuten zu spät. Wie steigst du ins Gespräch ein?",
        hint: "Entschuldigung — Grund — sofort zum Thema.",
        standard: "Entschuldigt die Verspätung, die Straßenbahn ist ausgefallen. Ich bin jetzt da — wo seid ihr gerade?",
        local: "Sorry für die Verspätung, die Bim ist ausgefallen. Jetzt bin ich da — wo seid’s gerade?",
        coach: "Kurz entschuldigen und sofort wieder handlungsfähig werden. Lange Erklärungen machen dich nur unsicherer."
      },
      {
        text: "Jemand sagt: Das Wetter ist heute aber zach. Deine Antwort?",
        hint: "Reagiere und häng eine eigene Beobachtung an.",
        standard: "Allerdings. In der Früh hat es noch gut ausgesehen, und jetzt ist es schon wieder grau.",
        local: "Voll zach. In der Früh hat’s noch gut ausgeschaut, und jetzt ist schon wieder alles grau.",
        coach: "Wiederhole ruhig ein Schlüsselwort deines Gegenübers. Das schafft sofort Anschluss und gibt dir Startzeit."
      }
    ]
  }
};

const phrases = [
  {
    phrase: "Das geht sich aus.",
    meaning: "Es passt, reicht oder ist machbar — zeitlich, räumlich oder finanziell.",
    example: "„Bis Donnerstag geht sich das locker aus.“",
    category: "standard",
    kind: "ÖSTERREICHISCHER ALLTAG",
    register: "neutral · sehr häufig"
  },
  {
    phrase: "Passt schon.",
    meaning: "Je nach Ton: in Ordnung, kein Problem, danke — es reicht aber auch.",
    example: "„Soll ich noch helfen?“ — „Danke, passt schon.“",
    category: "standard",
    kind: "ÖSTERREICHISCHER ALLTAG",
    register: "neutral · Ton beachten"
  },
  {
    phrase: "Ich kenn mich aus.",
    meaning: "Ich verstehe es / weiß, wie es funktioniert. Verneint: Ich bin verwirrt.",
    example: "„Danke für die Erklärung, jetzt kenn ich mich aus.“",
    category: "standard",
    kind: "ÖSTERREICHISCHER ALLTAG",
    register: "neutral"
  },
  {
    phrase: "Das war’s schon.",
    meaning: "Freundlicher Abschluss beim Bestellen oder Aufzählen.",
    example: "„Sonst noch etwas?“ — „Nein danke, das war’s schon.“",
    category: "standard",
    kind: "FERTIGER BAUSTEIN",
    register: "neutral"
  },
  {
    phrase: "Heuer",
    meaning: "Dieses Jahr. Österreichisches Standarddeutsch, nicht bloß Dialekt.",
    example: "„Heuer fahren wir im September auf Urlaub.“",
    category: "standard",
    kind: "AUSTRIAZISMUS",
    register: "Standard in Österreich"
  },
  {
    phrase: "Gleichfalls!",
    meaning: "Dir/Ihnen auch — die kompakte Antwort auf einen guten Wunsch.",
    example: "„Schönes Wochenende!“ — „Danke, gleichfalls!“",
    category: "standard",
    kind: "SOFORTANTWORT",
    register: "neutral"
  },
  {
    phrase: "Na servas!",
    meaning: "Drückt Überraschung, Respekt oder leichte Überforderung aus.",
    example: "„Der Zug hat schon wieder 40 Minuten Verspätung.“ — „Na servas!“",
    category: "vienna",
    kind: "WIENER REAKTION",
    register: "umgangssprachlich"
  },
  {
    phrase: "Geh bitte!",
    meaning: "Ach komm! Das kann Unglauben, Ärger oder freundliches Abwinken zeigen.",
    example: "„Du bist sicher der Beste hier.“ — „Geh bitte!“",
    category: "vienna",
    kind: "WIENER REAKTION",
    register: "umgangssprachlich · Ton zählt"
  },
  {
    phrase: "Ur gut.",
    meaning: "Sehr gut. „Ur“ ist in Wien ein besonders häufiger Verstärker.",
    example: "„Das neue Lokal ist ur gemütlich.“",
    category: "vienna",
    kind: "WIENER VERSTÄRKER",
    register: "locker · eher informell"
  },
  {
    phrase: "A bissl",
    meaning: "Ein bisschen — eine kleine, leicht verwendbare Portion Dialekt.",
    example: "„Wart noch a bissl, dann gehen wir.“",
    category: "vienna",
    kind: "DIALEKTFARBE",
    register: "locker"
  },
  {
    phrase: "Einen Schmäh führen",
    meaning: "Scherzen, plaudern oder jemanden charmant unterhalten.",
    example: "„Der führt mit jedem im Lokal einen Schmäh.“",
    category: "vienna",
    kind: "WIENERISCH",
    register: "umgangssprachlich"
  },
  {
    phrase: "Also, ich würd sagen …",
    meaning: "Ein natürlicher Satzstarter, während du deinen Gedanken sortierst.",
    example: "„Also, ich würd sagen, wir probieren es zuerst so.“",
    category: "rescue",
    kind: "ZEIT GEWINNEN",
    register: "überall brauchbar"
  },
  {
    phrase: "Wie soll ich sagen …",
    meaning: "Signalisiert, dass du nach der passenden Formulierung suchst — ohne still zu werden.",
    example: "„Es war, wie soll ich sagen, ein bisschen chaotisch.“",
    category: "rescue",
    kind: "ZEIT GEWINNEN",
    register: "neutral"
  },
  {
    phrase: "Jedenfalls …",
    meaning: "Bringt dich nach einem Nebengedanken zurück zur Hauptsache.",
    example: "„Jedenfalls haben wir am Ende eine Lösung gefunden.“",
    category: "rescue",
    kind: "WEITERREDEN",
    register: "neutral"
  },
  {
    phrase: "Was ich damit sagen will …",
    meaning: "Hilft dir, einen Gedanken neu zu ordnen oder klarer zu formulieren.",
    example: "„Was ich damit sagen will: Wir brauchen noch einen Tag.“",
    category: "rescue",
    kind: "NEU ANSETZEN",
    register: "neutral · beruflich"
  }
];

const defaultState = {
  streak: 0,
  totalMinutes: 0,
  activeWords: 0,
  localPhrases: 0,
  weekMinutes: [0, 0, 0, 0, 0, 0, 0],
  savedPhrases: [],
  spontaneousAnswers: 0,
  sessions: 0,
  responseStartHistory: [],
  phraseUsage: {},
  lastPracticeDate: "",
  weekAnchorDate: "",
  settings: { autoSpeak: true, pressure: true, voice: "" }
};

const stored = JSON.parse(localStorage.getItem("sogs-state") || "null");
const state = {
  ...defaultState,
  ...(stored || {}),
  responseStartHistory: stored?.responseStartHistory || [],
  phraseUsage: stored?.phraseUsage || {},
  settings: { ...defaultState.settings, ...(stored?.settings || {}) }
};

let currentView = "home";
let currentScenarioKey = "wuerstelstand";
let currentPromptIndex = 0;
let currentRegister = "standard";
let recognition = null;
let isRecording = false;
let recordingStartedAt = 0;
let recordingElapsed = 0;
let recordingTimer = null;
let promptReadyAt = 0;
let responseStart = null;
let finalTranscript = "";
let countdownTimer = null;
let currentAttemptCounted = false;
let toastTimer = null;
let voices = [];
let deferredInstallPrompt = null;

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

function persistState() {
  localStorage.setItem("sogs-state", JSON.stringify(state));
}

function localDateStamp(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dayDifference(olderStamp, newerStamp) {
  if (!olderStamp || !newerStamp) return 0;
  const older = new Date(`${olderStamp}T12:00:00`);
  const newer = new Date(`${newerStamp}T12:00:00`);
  return Math.round((newer - older) / 86400000);
}

function rollWeeklyData() {
  const today = localDateStamp();
  if (!state.weekAnchorDate) {
    state.weekAnchorDate = today;
    persistState();
    return;
  }
  const elapsed = dayDifference(state.weekAnchorDate, today);
  if (elapsed <= 0) return;
  if (elapsed >= 7) state.weekMinutes = [0, 0, 0, 0, 0, 0, 0];
  else state.weekMinutes = [...state.weekMinutes.slice(elapsed), ...Array(elapsed).fill(0)];
  state.weekAnchorDate = today;
  persistState();
}

function markPracticeDay() {
  const today = localDateStamp();
  if (state.lastPracticeDate === today) return;
  const gap = dayDifference(state.lastPracticeDate, today);
  state.streak = gap === 1 ? state.streak + 1 : 1;
  state.lastPracticeDate = today;
}

function switchView(view) {
  if (!$( `[data-view="${view}"]` )) return;
  currentView = view;
  $$(".view").forEach((section) => section.classList.toggle("is-active", section.dataset.view === view));
  $$(".nav-link, .mobile-nav button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.viewTarget === view || (view === "practice" && button.dataset.viewTarget === "home"));
  });
  if (view !== "practice") stopRecording();
  if (view !== "practice") window.speechSynthesis?.cancel();
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (view === "progress") updateProgressUI();
}

function cleanSpeechText(text) {
  return text.replace(/[„“”]/g, "").replace(/’/g, "'");
}

function getPreferredVoice() {
  if (state.settings.voice) {
    const selected = voices.find((voice) => voice.name === state.settings.voice);
    if (selected) return selected;
  }
  return voices.find((voice) => /de[-_]AT/i.test(voice.lang))
    || voices.find((voice) => /austria|österreich/i.test(`${voice.name} ${voice.lang}`))
    || voices.find((voice) => /^de/i.test(voice.lang));
}

function speakText(text, onEnd) {
  if (!("speechSynthesis" in window)) {
    showToast("Vorlesen wird von diesem Browser leider nicht unterstützt.");
    onEnd?.();
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(cleanSpeechText(text));
  utterance.lang = "de-AT";
  utterance.rate = 0.9;
  utterance.pitch = 0.98;
  const voice = getPreferredVoice();
  if (voice) utterance.voice = voice;
  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();
  window.speechSynthesis.speak(utterance);
}

function loadVoices() {
  if (!("speechSynthesis" in window)) return;
  voices = window.speechSynthesis.getVoices();
  const select = $("#voice-select");
  const germanVoices = voices.filter((voice) => /^de/i.test(voice.lang));
  select.innerHTML = '<option value="">Automatisch · de-AT bevorzugt</option>';
  germanVoices.forEach((voice) => {
    const option = document.createElement("option");
    option.value = voice.name;
    option.textContent = `${voice.name} · ${voice.lang}`;
    option.selected = state.settings.voice === voice.name;
    select.append(option);
  });
}

function startScenario(key) {
  if (!scenarios[key]) return;
  currentScenarioKey = key;
  currentPromptIndex = 0;
  currentRegister = "standard";
  currentAttemptCounted = false;
  switchView("practice");
  renderPrompt();
}

function renderPrompt() {
  const scenario = scenarios[currentScenarioKey];
  const prompt = scenario.prompts[currentPromptIndex];
  currentAttemptCounted = false;
  finalTranscript = "";
  recordingElapsed = 0;
  responseStart = null;
  clearInterval(recordingTimer);
  clearInterval(countdownTimer);

  $("#stage-icon").textContent = scenario.icon;
  $("#stage-mode").textContent = scenario.title;
  $("#stage-goal").textContent = scenario.goal;
  $("#speaker-role").textContent = scenario.speaker;
  $("#speaker-avatar").textContent = scenario.avatar;
  $("#prompt-text").textContent = `„${prompt.text}“`;
  $("#prompt-hint").textContent = prompt.hint;
  $("#practice-step-label").textContent = `Situation ${currentPromptIndex + 1} von ${scenario.prompts.length}`;
  $("#practice-progress-bar").style.width = `${((currentPromptIndex + 1) / scenario.prompts.length) * 100}%`;
  $("#countdown-display").textContent = state.settings.pressure ? "3,0 s" : "aus";
  $("#transcript").textContent = "";
  $("#recording-time").textContent = "00:00";
  $("#recording-label").textContent = "Bereit, wenn du es bist";
  $("#answer-area").hidden = false;
  $("#feedback-area").hidden = true;
  $("#practice-view").classList.remove("is-recording");
  $$("[data-register]").forEach((button) => button.classList.toggle("is-active", button.dataset.register === currentRegister));

  const markReady = () => {
    promptReadyAt = Date.now();
    startCountdown();
  };

  promptReadyAt = Date.now();
  if (state.settings.autoSpeak) {
    $("#recording-label").textContent = "Hör kurz zu …";
    speakText(prompt.text, markReady);
  } else {
    markReady();
  }
}

function startCountdown() {
  clearInterval(countdownTimer);
  if (!state.settings.pressure) {
    $("#countdown-display").textContent = "aus";
    return;
  }
  const start = Date.now();
  const update = () => {
    const remaining = Math.max(0, 3 - (Date.now() - start) / 1000);
    $("#countdown-display").textContent = `${remaining.toFixed(1).replace(".", ",")} s`;
    if (remaining <= 0) {
      clearInterval(countdownTimer);
      $("#countdown-display").textContent = "Los!";
    }
  };
  update();
  countdownTimer = setInterval(update, 100);
}

function setupRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    $("#browser-note").hidden = false;
    $("#mic-button").setAttribute("aria-label", "Spracherkennung nicht verfügbar");
    return;
  }

  recognition = new SpeechRecognition();
  recognition.lang = "de-AT";
  recognition.continuous = true;
  recognition.interimResults = true;

  recognition.onresult = (event) => {
    let interim = "";
    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const text = event.results[i][0].transcript;
      if (event.results[i].isFinal) finalTranscript += `${text} `;
      else interim += text;
    }
    $("#transcript").textContent = `${finalTranscript}${interim}`.trim();
  };

  recognition.onerror = (event) => {
    if (event.error === "not-allowed") {
      showToast("Bitte erlaube den Mikrofonzugriff — oder tipp deine Antwort ein.");
      $("#browser-note").hidden = false;
    } else if (event.error !== "no-speech" && event.error !== "aborted") {
      showToast("Die Spracherkennung hatte kurz ein Problem. Versuch’s noch einmal.");
    }
    stopRecording();
  };

  recognition.onend = () => {
    if (isRecording) stopRecording(false);
  };
}

function toggleRecording() {
  if (!recognition) {
    $("#transcript").focus();
    showToast("Tipp deine Antwort ein — die Auswertung funktioniert trotzdem.");
    return;
  }
  if (isRecording) stopRecording();
  else startRecording();
}

function startRecording() {
  if (isRecording || $("#answer-area").hidden) return;
  window.speechSynthesis?.cancel();
  clearInterval(countdownTimer);
  responseStart = Math.max(0, (Date.now() - promptReadyAt) / 1000);
  recordingStartedAt = Date.now();
  finalTranscript = $("#transcript").textContent.trim();
  if (finalTranscript) finalTranscript += " ";
  isRecording = true;
  $("#practice-view").classList.add("is-recording");
  $("#recording-label").textContent = "Du sprichst — bleib im Fluss";
  $("#mic-button").setAttribute("aria-label", "Aufnahme stoppen");
  try {
    recognition.start();
  } catch (_) {
    isRecording = false;
    $("#practice-view").classList.remove("is-recording");
  }
  recordingTimer = setInterval(() => {
    recordingElapsed = (Date.now() - recordingStartedAt) / 1000;
    $("#recording-time").textContent = formatTime(recordingElapsed);
  }, 250);
}

function stopRecording(callRecognition = true) {
  if (!isRecording) return;
  isRecording = false;
  recordingElapsed = Math.max(recordingElapsed, (Date.now() - recordingStartedAt) / 1000);
  clearInterval(recordingTimer);
  $("#practice-view").classList.remove("is-recording");
  $("#recording-label").textContent = "Aufnahme beendet — bereit zur Auswertung";
  $("#mic-button").setAttribute("aria-label", "Aufnahme starten");
  if (callRecognition) {
    try { recognition?.stop(); } catch (_) { /* already stopped */ }
  }
}

function formatTime(seconds) {
  const whole = Math.floor(seconds);
  return `${String(Math.floor(whole / 60)).padStart(2, "0")}:${String(whole % 60).padStart(2, "0")}`;
}

function normalize(text) {
  return text
    .toLocaleLowerCase("de-AT")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zäöüß0-9\s]/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function evaluateAnswer() {
  stopRecording();
  const raw = $("#transcript").textContent.trim();
  if (!raw) {
    showToast("Sag oder schreib zuerst ein paar Sätze — dann schauen wir gemeinsam drauf.");
    $("#transcript").focus();
    return;
  }

  const normalized = normalize(raw);
  const words = normalized ? normalized.split(" ").filter(Boolean) : [];
  const effectiveDuration = recordingElapsed || Math.max(4, words.length / 1.7);
  const pace = Math.round((words.length / effectiveDuration) * 60);
  const fillers = normalized.match(/\b(ahm|ah|ähm|äh|hm|also|quasi|sozusagen)\b/g) || [];
  const connectors = normalized.match(/\b(und|aber|weil|deshalb|jedenfalls|eigentlich|wenn|obwohl|ubrigens|spater|zuerst)\b/g) || [];
  const matchedPhrases = phrases.filter((item) => {
    const phraseWords = normalize(item.phrase).split(" ").filter((word) => word.length > 3);
    return phraseWords.some((word) => normalized.includes(word));
  });

  const startSeconds = responseStart ?? Math.min(9.9, Math.max(0.8, (Date.now() - promptReadyAt) / 1000));
  const startScore = Math.max(20, 105 - startSeconds * 18);
  const pacePenalty = pace < 85 ? (85 - pace) * 0.9 : pace > 175 ? (pace - 175) * 0.8 : 0;
  const paceScore = Math.max(25, 100 - pacePenalty);
  const fillerScore = Math.max(30, 100 - fillers.length * 16);
  const flowScore = Math.min(100, 42 + words.length * 3 + connectors.length * 6);
  const score = Math.round(startScore * 0.3 + paceScore * 0.25 + fillerScore * 0.2 + flowScore * 0.25);

  const scenario = scenarios[currentScenarioKey];
  const prompt = scenario.prompts[currentPromptIndex];
  let title = "Guat! Das war schon flüssig.";
  if (score >= 88) title = "Sehr stark — das kommt spontan.";
  else if (score < 62) title = "Gut angefangen. Jetzt noch mutiger.";

  let coachMessage = prompt.coach;
  if (words.length < 6) {
    coachMessage = "Der Einstieg sitzt. Häng jetzt noch einen Grund oder eine Rückfrage an — so trainierst du, über den ersten Satz hinaus im Fluss zu bleiben.";
  } else if (fillers.length > 2) {
    coachMessage = "Ersetze stille Denkpausen lieber durch einen bewussten Satzstarter wie „Also, ich würde sagen …“. Ein guter Baustein wirkt sicherer als mehrere Fülllaute.";
  } else if (pace < 80) {
    coachMessage = "Deine Antwort ist klar. Versuch sie noch einmal in Sinneinheiten statt Wort für Wort — die kleinen Wortgruppen machen das Tempo natürlicher.";
  }

  $("#feedback-title").textContent = title;
  $("#fluency-score").textContent = score;
  $("#score-ring").style.setProperty("--score", score);
  $("#metric-start").textContent = `${startSeconds.toFixed(1).replace(".", ",")} s`;
  $("#metric-start-note").textContent = startSeconds <= 2 ? "spontan" : startSeconds <= 3.5 ? "solide" : "hier liegt dein Hebel";
  $("#metric-pace").textContent = pace || "—";
  $("#metric-fillers").textContent = fillers.length;
  $("#metric-filler-note").textContent = fillers.length ? `„${fillers.slice(0, 2).join(" · ")}“` : "sauber";
  $("#coach-message").textContent = coachMessage;
  $("#natural-answer").textContent = `„${prompt[currentRegister]}“`;
  $("#answer-area").hidden = true;
  $("#feedback-area").hidden = false;

  if (!currentAttemptCounted) {
    const minutes = Math.max(0.1, effectiveDuration / 60);
    state.totalMinutes = Number((state.totalMinutes + minutes).toFixed(1));
    state.weekMinutes[6] = Number((state.weekMinutes[6] + minutes).toFixed(1));
    state.activeWords += new Set(words.filter((word) => word.length > 3)).size;
    matchedPhrases.forEach((item) => {
      state.phraseUsage[item.phrase] = (state.phraseUsage[item.phrase] || 0) + 1;
    });
    state.localPhrases = Object.keys(state.phraseUsage).length;
    if (startSeconds < 2) state.spontaneousAnswers += 1;
    state.responseStartHistory.push(Number(startSeconds.toFixed(2)));
    state.responseStartHistory = state.responseStartHistory.slice(-30);
    if (currentPromptIndex === 0) {
      state.sessions += 1;
      markPracticeDay();
    }
    currentAttemptCounted = true;
    persistState();
    updateStatsUI();
  }
}

function nextPrompt() {
  const scenario = scenarios[currentScenarioKey];
  if (currentPromptIndex < scenario.prompts.length - 1) {
    currentPromptIndex += 1;
    renderPrompt();
  } else {
    showToast("Runde geschafft — sehr leiwand!");
    switchView("progress");
  }
}

function retryPrompt() {
  $("#feedback-area").hidden = true;
  $("#answer-area").hidden = false;
  $("#transcript").textContent = "";
  $("#recording-time").textContent = "00:00";
  $("#recording-label").textContent = "Nochmal — diesmal ohne Denkpause";
  recordingElapsed = 0;
  responseStart = null;
  finalTranscript = "";
  promptReadyAt = Date.now();
  startCountdown();
}

function setRegister(register) {
  currentRegister = register;
  $$("[data-register]").forEach((button) => button.classList.toggle("is-active", button.dataset.register === register));
  $("#register-note").textContent = register === "local"
    ? "Wiener Umgangssprache — nur so viel Dialekt, wie sich für dich echt anfühlt."
    : "Österreichisches Standarddeutsch — natürlich und überall passend.";
  const prompt = scenarios[currentScenarioKey]?.prompts[currentPromptIndex];
  if (prompt && !$("#feedback-area").hidden) $("#natural-answer").textContent = `„${prompt[register]}“`;
}

function renderPhrases(filter = "all", query = "") {
  const grid = $("#phrase-grid");
  const search = normalize(query);
  const visible = phrases.filter((item) => {
    const matchesFilter = filter === "all" || item.category === filter;
    const haystack = normalize(`${item.phrase} ${item.meaning} ${item.example}`);
    return matchesFilter && (!search || haystack.includes(search));
  });

  grid.innerHTML = visible.map((item) => {
    const saved = state.savedPhrases.includes(item.phrase);
    return `
      <article class="phrase-card" data-category="${item.category}">
        <div class="phrase-card-top">
          <span class="phrase-kind">${item.kind}</span>
          <button class="save-phrase ${saved ? "is-saved" : ""}" type="button" data-save-phrase="${item.phrase}" aria-label="${saved ? "Aus Favoriten entfernen" : "Als Favorit speichern"}">${saved ? "★" : "☆"}</button>
        </div>
        <h3>${item.phrase}</h3>
        <p class="phrase-meaning">${item.meaning}</p>
        <p class="phrase-example">${item.example}</p>
        <span class="phrase-register">${item.register}</span>
        <button class="audio-button" type="button" data-speak="${item.phrase}" aria-label="${item.phrase} anhören">◖</button>
      </article>`;
  }).join("");
  $("#phrase-empty").hidden = visible.length > 0;
}

function toggleSavedPhrase(phrase) {
  const index = state.savedPhrases.indexOf(phrase);
  if (index >= 0) {
    state.savedPhrases.splice(index, 1);
    showToast("Aus deinen Favoriten entfernt.");
  } else {
    state.savedPhrases.push(phrase);
    showToast("Gespeichert — die Wendung kommt wieder.");
  }
  persistState();
  const activeFilter = $("[data-phrase-filter].is-active")?.dataset.phraseFilter || "all";
  renderPhrases(activeFilter, $("#phrase-search").value);
}

function renderWeekBars() {
  const formatter = new Intl.DateTimeFormat("de-AT", { weekday: "short" });
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    return formatter.format(date).replace(".", "").slice(0, 2);
  });
  const max = Math.max(...state.weekMinutes, 1);
  $("#week-bars").innerHTML = state.weekMinutes.map((minutes, index) => `
    <div class="day-bar ${index === 6 ? "is-today" : ""}" title="${minutes.toFixed(1).replace(".", ",")} Minuten">
      <i style="--bar-height:${Math.max(5, (minutes / max) * 100)}%"></i><span>${days[index]}</span>
    </div>`).join("");
}

function updateStatsUI() {
  const starts = state.responseStartHistory || [];
  const recent = starts.slice(-7);
  const average = recent.length ? recent.reduce((sum, value) => sum + value, 0) / recent.length : null;
  $("#header-streak").textContent = state.streak;
  $("#progress-streak").textContent = state.streak;
  $("#active-words").textContent = state.activeWords;
  $("#local-phrases").textContent = state.localPhrases;
  $("#speak-minutes").textContent = Math.round(state.totalMinutes);
  $("#home-start-time").innerHTML = average === null
    ? "—<small>s</small>"
    : `${average.toFixed(1).replace(".", ",")}<small>s</small>`;
  const trend = $(".main-stat .trend");
  trend.textContent = average === null ? "Noch keine Messung" : `${recent.length} Antworten gemessen`;
  $("#progress-preview-title").innerHTML = state.sessions === 0
    ? "Heute fängt’s<br><em>einfach an.</em>"
    : "Du sprichst schon<br><em>flüssiger.</em>";
  $("#progress-preview-copy").textContent = state.sessions === 0
    ? "Deine erste Antwort setzt den Ausgangspunkt. Danach wird jeder kleine Fortschritt sichtbar."
    : "Deine Denkpausen werden kürzer. Genau dort entsteht echte Spontaneität.";
  renderWeekBars();
}

function updateProgressUI() {
  updateStatsUI();
  renderResponseChart();
  $("#mastery-count").textContent = state.localPhrases;
  const percent = Math.min(100, Math.round((state.spontaneousAnswers / 10) * 100));
  $("#goal-percent").textContent = `${percent}%`;
  $(".goal-ring").style.background = `conic-gradient(var(--coral) ${percent}%, rgba(255,255,255,.12) 0)`;
  $("#goal-copy").textContent = state.spontaneousAnswers >= 10
    ? "Geschafft! Deine nächsten Antworten trainieren schon das neue Level."
    : `Noch ${10 - state.spontaneousAnswers} spontane Antworten — das geht sich aus.`;

  const dayFormatter = new Intl.DateTimeFormat("de-AT", { weekday: "short" });
  const dayLetters = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    return dayFormatter.format(date).replace(".", "").slice(0, 1);
  });
  $("#calendar-row").innerHTML = dayLetters.map((day, index) => `
    <div class="calendar-day ${state.weekMinutes[index] > 0 ? "done" : ""}"><span>${day}</span><i>${state.weekMinutes[index] > 0 ? "✓" : index + 1}</i></div>`).join("");

  const usage = Object.entries(state.phraseUsage || {}).sort((a, b) => b[1] - a[1]).slice(0, 4);
  $("#mastery-list").innerHTML = usage.length
    ? usage.map(([phrase, count]) => {
      const mastery = Math.min(96, 34 + count * 18);
      const label = count >= 4 ? "sitzt" : count >= 2 ? "sicher" : "neu";
      return `<div><span>${phrase}</span><i style="--mastery: ${mastery}%"></i><b>${label}</b></div>`;
    }).join("")
    : '<div class="mastery-empty">Verwende deine erste österreichische Wendung im Training — dann taucht sie hier auf.</div>';
}

function renderResponseChart() {
  const chart = $("#line-chart");
  const values = (state.responseStartHistory || []).slice(-7);
  chart.classList.toggle("no-data", values.length < 2);
  if (values.length < 2) return;

  const width = 700;
  const height = 190;
  const maxValue = Math.max(4, ...values);
  const minValue = Math.min(0.5, ...values);
  const range = Math.max(1, maxValue - minValue);
  const points = values.map((value, index) => {
    const x = (index / (values.length - 1)) * width;
    const y = 12 + ((maxValue - value) / range) * (height - 28);
    return [x, y];
  });
  const line = points.map(([x, y], index) => `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  $(".line", chart).setAttribute("d", line);
  $(".area", chart).setAttribute("d", `${line} L ${width} 220 L 0 220 Z`);
  $(".chart-labels", chart).innerHTML = values.map((_, index) => `<span>${index + 1}</span>`).join("");

  const first = values[0];
  const last = values.at(-1);
  const summaryValues = $$(".chart-summary strong");
  summaryValues[0].textContent = `${first.toFixed(1).replace(".", ",")} s`;
  summaryValues[1].textContent = `${last.toFixed(1).replace(".", ",")} s`;
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2700);
}

function openSettings() {
  $("#auto-speak-setting").checked = state.settings.autoSpeak;
  $("#pressure-setting").checked = state.settings.pressure;
  $("#voice-select").value = state.settings.voice;
  $("#settings-dialog").showModal();
}

function saveSettings() {
  state.settings.autoSpeak = $("#auto-speak-setting").checked;
  state.settings.pressure = $("#pressure-setting").checked;
  state.settings.voice = $("#voice-select").value;
  persistState();
  showToast("Gespeichert. Passt!");
}

function setupInstallExperience() {
  const installPanel = $("#install-panel");
  const installButton = $("#install-app-button");
  const installNote = $("#install-note");
  const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const isAppleMobile = /iphone|ipad|ipod/i.test(navigator.userAgent);

  const showInstalledState = () => {
    localStorage.removeItem("sogs-install-pending");
    installPanel.classList.add("is-installed");
    installPanel.classList.remove("is-pending");
    installNote.textContent = "Installiert — du findest Sog's jetzt in deiner App-Übersicht.";
    installButton.hidden = true;
    installButton.disabled = true;
  };

  const showPendingState = () => {
    installPanel.classList.add("is-pending");
    installPanel.classList.remove("is-installed");
    installNote.textContent = "Android bereitet die App noch vor. Erst wenn Sog's separat geöffnet werden kann, ist die Installation fertig.";
    installButton.hidden = true;
    installButton.disabled = true;
  };

  if (standalone) {
    showInstalledState();
    return;
  }

  localStorage.removeItem("sogs-installed");
  const pendingSince = Number(localStorage.getItem("sogs-install-pending") || 0);
  if (pendingSince && Date.now() - pendingSince < 15 * 60 * 1000) {
    showPendingState();
    return;
  }
  localStorage.removeItem("sogs-install-pending");

  installNote.textContent = isAppleMobile
    ? "In Safari: Teilen antippen und „Zum Home-Bildschirm“ wählen."
    : "In Chrome kannst du Sog's als eigenständige App installieren.";

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    localStorage.removeItem("sogs-installed");
    localStorage.removeItem("sogs-install-pending");
    installPanel.classList.remove("is-installed");
    installPanel.classList.remove("is-pending");
    installButton.disabled = false;
    deferredInstallPrompt = event;
    installButton.hidden = false;
  });

  installButton.addEventListener("click", async () => {
    if (!deferredInstallPrompt) {
      showToast(isAppleMobile ? "Safari → Teilen → Zum Home-Bildschirm" : "Öffne das Browsermenü und wähle „App installieren“.");
      return;
    }
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installButton.hidden = true;
    showToast(choice.outcome === "accepted" ? "Sog's wird installiert." : "Installation abgebrochen.");
  });

  window.addEventListener("appinstalled", () => {
    localStorage.setItem("sogs-install-pending", String(Date.now()));
    showPendingState();
    showToast("Android bereitet Sog's jetzt im Hintergrund vor.");
  });
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {
      // The app remains fully usable when service workers are unavailable.
    });
  });
}

function handleLaunchRoute() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("start") === "training") startScenario("wuerstelstand");
  else if (params.get("view") === "phrases") switchView("phrases");
  else if (params.get("view") === "tutor") switchView("tutor");
}

document.addEventListener("click", (event) => {
  const viewButton = event.target.closest("[data-view-target]");
  if (viewButton) switchView(viewButton.dataset.viewTarget);

  const scenarioButton = event.target.closest("[data-start-scenario]");
  if (scenarioButton) startScenario(scenarioButton.dataset.startScenario);

  const modeButton = event.target.closest("[data-start-mode]");
  if (modeButton) startScenario(modeButton.dataset.startMode);

  const speakButton = event.target.closest("[data-speak]");
  if (speakButton) speakText(speakButton.dataset.speak);

  const saveButton = event.target.closest("[data-save-phrase]");
  if (saveButton) toggleSavedPhrase(saveButton.dataset.savePhrase);

  const registerButton = event.target.closest("[data-register]");
  if (registerButton) setRegister(registerButton.dataset.register);

  const insertButton = event.target.closest("[data-insert-phrase]");
  if (insertButton) {
    const transcript = $("#transcript");
    transcript.textContent = `${transcript.textContent.trim()} ${insertButton.dataset.insertPhrase}`.trim();
    transcript.focus();
    showToast("Satzstarter eingesetzt — jetzt den Gedanken zu Ende bringen.");
  }
});

$("#mic-button").addEventListener("click", toggleRecording);
$("#evaluate-button").addEventListener("click", evaluateAnswer);
$("#next-prompt-button").addEventListener("click", nextPrompt);
$("#retry-button").addEventListener("click", retryPrompt);
$("#skip-button").addEventListener("click", nextPrompt);
$("#play-prompt").addEventListener("click", () => speakText(scenarios[currentScenarioKey].prompts[currentPromptIndex].text));
$("#speak-natural").addEventListener("click", () => speakText(scenarios[currentScenarioKey].prompts[currentPromptIndex][currentRegister]));
$("#practice-help").addEventListener("click", () => showToast(scenarios[currentScenarioKey].prompts[currentPromptIndex].hint));
$("#settings-button").addEventListener("click", openSettings);
$("#settings-dialog").addEventListener("close", () => {
  if ($("#settings-dialog").returnValue === "default") saveSettings();
});

$$('[data-phrase-filter]').forEach((button) => {
  button.addEventListener("click", () => {
    $$('[data-phrase-filter]').forEach((item) => item.classList.toggle("is-active", item === button));
    renderPhrases(button.dataset.phraseFilter, $("#phrase-search").value);
  });
});

$("#phrase-search").addEventListener("input", (event) => {
  const activeFilter = $("[data-phrase-filter].is-active")?.dataset.phraseFilter || "all";
  renderPhrases(activeFilter, event.target.value);
});

document.addEventListener("keydown", (event) => {
  const editable = event.target.matches("input, textarea, select, [contenteditable='true']");
  if (event.code === "Space" && currentView === "practice" && !editable && $("#feedback-area").hidden) {
    event.preventDefault();
    toggleRecording();
  }
});

window.speechSynthesis?.addEventListener("voiceschanged", loadVoices);

setupRecognition();
loadVoices();
rollWeeklyData();
renderPhrases();
updateStatsUI();
updateProgressUI();
setupInstallExperience();
registerServiceWorker();
handleLaunchRoute();
