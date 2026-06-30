# Sog's — German fluency practice for Vienna

Sog's is a local, dependency-free web app for turning passive B2 German into faster, more confident speech. It focuses on realistic Viennese situations, Austrian Standard German, a light layer of Viennese colloquial speech, and immediate fluency feedback.

## Start the app

From this folder, run:

```powershell
py -m http.server 4173
```

Then open [http://127.0.0.1:4173](http://127.0.0.1:4173) in Chrome or Edge. Using `localhost` is important because microphone access is normally blocked when the HTML file is opened directly.

## What is included

- Four multi-turn situations: Würstelstand, Stiegenhaus, Jour fixe, and Heuriger
- A 60-second rapid-response warm-up
- Austrian voice playback with `de-AT` preference
- Browser speech recognition with a typed-answer fallback
- Feedback on response time, speaking pace, fillers, and answer flow
- Standard Austrian and light Viennese answer variants
- 15 reusable expressions with search, filters, audio, and favourites
- Local progress storage; no account or server upload is used

## Browser note

Speech recognition is a browser feature and works best in current Chromium browsers. If it is unavailable, type into the answer field and use the same feedback flow. Voice and progress data remain in the browser through `localStorage`.

## Publish as a phone app with GitHub Pages

The project includes a PWA manifest, offline service worker, app icon, and a GitHub Pages workflow. After pushing it to a GitHub repository:

1. Open the repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. Open the **Actions** tab and wait for **Deploy Sog's to GitHub Pages** to finish.
4. Open the generated `https://...github.io/.../` address on your phone.
5. Android/Chrome: choose **Install app**. iPhone/Safari: choose **Share → Add to Home Screen**.

The hosted version uses HTTPS, so browser features such as microphone permission have the secure context they require. Speech recognition itself still depends on browser support.
