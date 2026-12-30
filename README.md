# Typewriter notes

A notes app that feels like typing on paper. Notes are kept only on the device you write them on; nothing is uploaded.

- `index.html` is the whole app (plain HTML, CSS and JavaScript, no build step).
- `sw.js` makes it work offline. Bump `VERSION` whenever a file changes.
- Hosted with GitHub Pages from the root of `main`.
- Fonts: Cutive Mono, Special Elite, Courier Prime, Yesteryear.
- Photos are kept in IndexedDB (`typewriter-notes`), everything else in localStorage.
- Secret notes are encrypted on the device with a key made from the passcode (PBKDF2 and AES-GCM). The passcode is never stored, so it cannot be recovered.
