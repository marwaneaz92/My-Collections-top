# My Collections 1.3.0

Android-first personal photo and PDF organizer. The app uses relative asset paths and is prepared for GitHub Pages at:

https://marwaneaz92.github.io/My-Collections-/

## Deploy to GitHub Pages
1. Upload the complete ZIP contents to the repository root on the `main` branch. Include the hidden `.github` folder.
2. In repository Settings → Pages, choose **GitHub Actions** as the source.
3. Wait for the Pages workflow to finish, then open the URL above on Android Chrome.
4. Use Chrome menu → Install app / Add to Home screen.

## Android APK (Capacitor)
Requires Node.js and Android Studio. Run `npm install`, `npm run build`, `npx cap add android` (only if Android platform is not already present), `npx cap sync android`, then `npx cap open android`. In Android Studio use Build → Build Bundle(s) / APK(s) → Build APK(s).

## Data safety
The IndexedDB database name remains `mycollections`. Version 2 adds a `documents` object store and retains the existing `folders` and `photos` stores. Existing photos and folders are not intentionally cleared by this upgrade. Back up regularly using Settings → Backup (ZIP). Browser/app data may still be erased by clearing site data or uninstalling the Android app.

## New in 1.3.0
- Full-screen photo viewer with X delete, favorite, previous/next, swipe-up details, pinch zoom, drag and double-tap zoom.
- PDF files can be added inside folders, previewed, renamed, edited, moved, searched and included in backups.
- Photo editor adds crop positioning and text vertical positioning.
- Book-style application logo in the header.

## Backup format
ZIP contains `manifest.json`, image blobs under `photos/`, and PDF blobs under `documents/`. Restore merges records and skips duplicate IDs.
