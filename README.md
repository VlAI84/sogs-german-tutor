# Sog's — German fluency practice for Vienna

Sog's turns passive B2 German into faster, more confident speech. It combines short everyday drills with a live AI tutor speaking Austrian Standard German and a light, natural layer of Viennese colloquial speech. Tavus supplies the realtime video avatar; the existing OpenAI voice tutor remains the automatic fallback.

## Start the complete app

The live tutor needs the included Node server so the OpenAI API key never reaches the browser.

1. Add the key to a local `.env` file:

   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   AVATAR_PROVIDER=tavus
   TAVUS_API_KEY=your_tavus_api_key_here
   TAVUS_PERSONA_ID=your_tavus_persona_id_here
   TAVUS_REPLICA_ID=your_tavus_replica_id_here
   PORT=4173
   ```

2. From this folder, run:

   ```powershell
   npm start
   ```

3. Open [http://127.0.0.1:4173](http://127.0.0.1:4173) in current Chrome or Edge.

Do not use `py -m http.server` for Phase 2. It serves the static screens but cannot create the secure OpenAI Realtime connection.

## Tavus video tutor setup

1. Create a Tavus account and an API key in its Developer Portal.
2. Start with a stock replica or train a verified custom replica, then copy its `replica_id`.
3. Create a Persona and paste the prompt from [TAVUS_PERSONA.md](./TAVUS_PERSONA.md) into its System prompt field.
4. Set that replica as the Persona's default or add `TAVUS_REPLICA_ID` to `.env`.
5. Copy the Persona ID and API key into `.env`, then restart `npm start`.

When Tavus is configured, **Video-Gespräch starten** creates a private realtime conversation URL on the server and embeds it in the tutor studio. Tavus's own room controls handle microphone, camera and live captions. Ending the call also ends the Tavus conversation so usage does not continue in the background.

If Tavus is incomplete or unavailable, the app keeps using the existing OpenAI WebRTC voice tutor. Provider keys are read only by `server.mjs` and are never sent to frontend code.

## Live tutor capabilities

- Realtime Tavus video call or OpenAI voice fallback over WebRTC
- Austrian German with a light Viennese register
- Semantic turn detection and interruption support
- Live transcript for both speakers
- Brief corrections inside the conversation
- On-demand personalised feedback on strengths, recurring errors, fluency and intelligibility
- Local counters for words, turns and filler words
- No API key in frontend code and no audio recording stored by this app

Pronunciation feedback is qualitative. The tutor can comment on audible intelligibility, rhythm, stress and conspicuous sounds, but it does not claim laboratory-grade phoneme scoring.

## Phase 1 practice

- Four multi-turn situations: Würstelstand, Stiegenhaus, Jour fixe and Heuriger
- A 60-second rapid-response warm-up
- Austrian voice playback with `de-AT` preference
- Browser speech recognition with a typed-answer fallback
- Feedback on response time, speaking pace, fillers and answer flow
- 15 reusable expressions with search, filters, audio and favourites
- Local progress storage in `localStorage`

## Deploy the complete phone app on Render

The included [`render.yaml`](./render.yaml) deploys the static PWA and Node backend together on one HTTPS address.

1. Commit and push the project to GitHub. Never commit `.env`.
2. Create a Render account and choose **New → Blueprint**.
3. Connect the `sogs-german-tutor` repository. Render detects `render.yaml`.
4. Enter the requested secret values in Render:

   - `OPENAI_API_KEY`
   - `TAVUS_API_KEY`
   - `TAVUS_PERSONA_ID` — the value beginning with `p`
   - `TAVUS_REPLICA_ID` — the value beginning with `r`

5. Apply the Blueprint and wait for `/api/health` to become healthy.
6. Open the resulting `https://…onrender.com` address on the phone.

Render's Free web service is sufficient for personal testing. It sleeps after a period without traffic, so the first opening can take about a minute while it wakes up. A paid instance removes that cold start.

### Install on the phone

- Android/Chrome: open the Render URL → browser menu → **Install app**.
- iPhone/Safari: open the Render URL → **Share** → **Add to Home Screen**.

Open the installed Sog's app, start **TAVUS VIDEO**, and allow camera and microphone access. Tavus's video room runs inside the app. The static GitHub Pages deployment can remain available for Phase 1, but it cannot run the live backend.

## Check the code

```powershell
npm run check
```

The health endpoint at `/api/health` reports whether the server found the key without exposing it.
