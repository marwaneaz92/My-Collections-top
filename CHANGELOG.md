# Changelog

## 1.3.0 – 2026-12-12
- Added IndexedDB version 2 migration that creates a `documents` store without deleting existing folders or photos.
- Added PDF import, preview, rename/edit metadata, folder movement, delete, global search, and ZIP backup/restore support.
- Rebuilt the full-screen photo viewer with delete, favorite, previous/next controls, vertical details panel, pinch-to-zoom, drag-to-pan, and double-tap zoom.
- Improved photo editor crop positioning and text placement controls while retaining original/edited/both saving choices.
- Added book logo to the application header and improved Android touch styling.
- Updated service-worker cache version.

## 1.2.0
- Photo name labels, grid sizing and immersive viewer groundwork.

## 1.1.0
- Existing collections, editor, themes, search and ZIP backup/restore.

## 1.3.1 – 2026-12-12
- Added a GitHub Actions Android build workflow that produces an installable debug APK artifact after pushes to `main` or manual runs.
- Expanded setup instructions for GitHub Pages and APK retrieval.
- Kept the existing IndexedDB database name and stores; no destructive database reset was added.
