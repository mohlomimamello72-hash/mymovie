# MyMovies (Netflix-style Movie Review Platform) — Submission Folder

**What's included**
- `frontend/` — React app (Bootstrap + custom CSS). Uses Firebase client for Auth (Email + Google).
- `server/` — Node.js + Express backend. Acts as TMDb proxy and (optionally) server-side review endpoints using Firebase Admin.
- `firebase.json` & `.firebaserc` — starter config for Firebase Hosting + Cloud Functions (optional).
- `README.md` — this file.

**How to prepare & run locally**

1. Install Node.js (v16+) and npm.
2. Create a Firebase project in the Firebase Console.
3. Enable **Authentication** (Email/Password and Google).
4. Create a Firestore database (in test mode while developing).
5. In Firebase Console -> Project Settings -> General, add a Web App and copy the Firebase client config.

**Set environment variables**

- Frontend (create a file `frontend/.env.local` with these):
```
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id

REACT_APP_API_BASE=http://localhost:5000
REACT_APP_TMDB_API_KEY=YOUR_TMDB_API_KEY   # optional if you call TMDb directly (we proxy through server)
```

- Server (create `server/.env`):
```
PORT=5000
TMDB_API_KEY=YOUR_TMDB_API_KEY
FIREBASE_SERVICE_ACCOUNT_PATH=./serviceAccountKey.json   # optional (for firebase-admin)
```

**Run locally**
- Start backend:
  ```
  cd server
  npm install
  npm run dev
  ```
- Start frontend:
  ```
  cd frontend
  npm install
  npm start
  ```
- Open http://localhost:3000

**Deployment**
- You can deploy frontend to Firebase Hosting.
- The server can be deployed as a Cloud Function or to Vercel/Heroku. See `server/README.md` for notes.

**Notes**
- This scaffold is a complete, minimal starting point meeting the assignment requirements.
- You **must** add your Firebase config and TMDb API key before authenticating or fetching movie data.
