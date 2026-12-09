# Attendance Register

A small attendance web app. Two pages: **Daily** (mark attendance, add people) and **Month report** (every day, present or absent).

It has no server. Names and attendance are saved inside your browser on the device you use. Backups go to a file you download, a file on your computer, or your Google Drive.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app |
| `icon.svg` | Icon used in the browser tab |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Icons for "Add to Home screen" |
| `apple-touch-icon.png` | Icon for iPhone and iPad home screens |
| `manifest.webmanifest` | Lets the page install like an app |

## Put it on GitHub and open it online

1. On GitHub, create a new repository, for example `attendance-register`. Keep it **Private** if your plan allows GitHub Pages for private repositories. Otherwise public is fine, because no attendance data is stored in the repository.
2. Upload every file in this folder to the repository root.
3. Open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. After a minute the app is live at `https://YOUR-NAME.github.io/attendance-register/`.

Data is stored per device and per web address. Open the app from the same address every time, and keep using one device for attendance, or restore a backup on the other.

## Backup options (Backup button, top right)

**Download backup.** Saves `attendance-backup-DATE.json`. Restore it from the same screen.

**Auto-save to this computer.** Works in Chrome or Edge on a computer. Choose a backup file once, for example inside a folder your Google Drive or OneDrive app syncs. The app rewrites that file after every change while the page is open. After you reopen the page the browser asks you to allow access again, so tap **Resume**.

**Google Drive.** You sign in with Google and the app keeps one file called `attendance-backup.json` up to date in your Drive after every change. The app can only see the file it created, not the rest of your Drive. Google sign-in lasts about one hour. After that, tap **Sign in again**.

### Get a Google Client ID (one time)

1. Go to https://console.cloud.google.com and create a project.
2. **APIs & Services > Library**: search for **Google Drive API** and click **Enable**.
3. **APIs & Services > OAuth consent screen**: choose **External**, fill in the app name and your email, and add yourself under **Test users**.
4. **APIs & Services > Credentials > Create credentials > OAuth client ID**. Application type: **Web application**.
5. Under **Authorized JavaScript origins** add your site address, for example `https://YOUR-NAME.github.io`. Add `http://localhost:8000` too if you want to try it on your own computer.
6. Copy the **Client ID**. Paste it in the app under **Backup > Google Drive**, then tap **Connect Google Drive**. The ID is saved in your browser.

You can also paste the Client ID into `index.html`, in the line `var GOOGLE_CLIENT_ID = '';`, so every device you use already has it. A Client ID is not a secret.

## Privacy

Aadhaar numbers, card photos and mobile numbers stay in your browser and in the backup files you create. Keep backup files in a private place. If the GitHub repository is public, never commit a backup file to it.

## Try it on your computer

```
cd attendance-register
python3 -m http.server 8000
```

Then open http://localhost:8000.
