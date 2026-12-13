# My Collections 1.3.1

Android-first personal photo and PDF organizer. The app uses relative asset paths and is prepared for GitHub Pages at:

https://marwaneaz92.github.io/My-Collections-top/

## Deploy to GitHub Pages
1. Extract this ZIP and upload **the contents** to the root of the `My-Collections-top` repository on the `main` branch. Keep the hidden `.github` folder and its workflow files.
2. In repository Settings → Pages, choose **GitHub Actions** as the source.
3. Push/commit the files. The `Deploy My Collections to GitHub Pages` workflow publishes the web app.
4. Open the URL above on Android Chrome. Use Chrome menu → Install app / Add to Home screen.

## Get an Android APK automatically
1. Upload/commit the project files to the `main` branch.
2. Open the repository's **Actions** tab.
3. Select **Build Android APK** and wait for the green check mark. This workflow is started automatically after each commit to `main`; you can also choose **Run workflow** to start it manually.
4. Open the completed workflow run and download the **My-Collections-Android-APK** artifact. Extract the downloaded artifact ZIP to get `app-debug.apk`.
5. Transfer `app-debug.apk` to the Android phone and install it. Android may ask you to allow installation from that source.

The APK workflow builds a debug APK automatically on each push to `main`, and can also be started manually from Actions → Build Android APK → Run workflow. It caches the Android debug signing key so later APK builds can update the same installed app when the cache is retained. A debug APK is suitable for personal testing and installation; a signed release APK is needed for Play Store distribution.

## Local Android build (optional)
Requires Node.js 22 and Android Studio with an Android SDK. Run:

```sh
npm install
npm run build
npx cap add android   # only once, if the android/ folder does not exist
npx cap sync android
npx cap open android
```

In Android Studio use Build → Build Bundle(s) / APK(s) → Build APK(s).

## Data safety
The IndexedDB database name remains `mycollections`. Version 2 adds a `documents` object store and retains the existing `folders` and `photos` stores. Existing photos and folders are not intentionally cleared by this upgrade. Back up regularly using Settings → Backup (ZIP). Browser/app data may still be erased by clearing site data or uninstalling the Android app. Installing the native APK and using the browser/PWA may create separate app data stores; export/import a backup when moving data between them.

## Features
- Nested folders, descriptions, colors, photo import and editing.
- Photo viewer with delete, favorite, previous/next, swipe-up details, pinch zoom, drag and double-tap zoom.
- PDF import, preview, metadata editing, folder movement, search, delete and ZIP backup/restore.
- English, French and Arabic RTL interface; themes and custom theme from image.
- PWA offline caching and Capacitor Android packaging.

## Backup format
ZIP contains `manifest.json`, image blobs under `photos/`, and PDF blobs under `documents/`. Restore merges records and skips duplicate IDs.
