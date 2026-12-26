ALOK NOTE 1.1.0 — Windows 11 / Brave / Chrome

INSTALL
1. Extract the ZIP to a permanent location, e.g. Documents.
2. Open brave://extensions/ (Chrome: chrome://extensions/).
3. Enable Developer mode and click Load unpacked.
4. Select the alok-note folder containing manifest.json.
5. Pin Alok Note using the browser's Extensions menu.

USE
- Toolbar icon: enter or paste text, optional title, folder and tags; Save note.
- Website: highlight text, right-click, choose Save selected text to Alok Note.
  Selected plain text and the source URL are stored in Web clippings. Browser pages
  that do not support normal context menus may not offer this option.
- Open notebook: search all note text, edit, pin, delete, copy or export individual
  notes as TXT. Create a folder by typing a new folder name when saving a note.
- Ctrl+S saves the dashboard editor. Save before closing the quick-capture popup.
- Settings: change notebook name, theme and accent color.
- Export backup: saves every saved note and notebook setting as a JSON file.
- Import backup: Merge keeps existing notes/settings and adds new note IDs;
  Replace restores the backup and removes notes not in it. Export first.

PRIVACY AND LIMITS
No API, server, external database, analytics, external network requests or new login.
Plain text and optional source URLs are saved in chrome.storage.local, with the
browser's local storage quota (typically 10 MB). Notes are not encrypted by this
extension; keep backups secure. No automatic sync. Removing the extension or
clearing its local storage can erase notes. Save backups regularly. Source web
pages are not copied, and formatting is not preserved in plain text notes.
The extension is independent of Regent AI & Web Manager.

UPGRADE FROM REGENT NOTES
Export a JSON backup from the old extension before installing. Import that
backup in Alok Note; use Replace to restore settings or Merge to keep the
new default appearance. Verify the notes before removing the old extension.
