# Setup Guide for VoiceVue AI

Your application requires several external services to function correctly. The 500 Internal Server error you are seeing during signup is likely due to the database connection failing (invalid `MONGODB_URI`).

Please update your `.env` file with the following real credentials:

## 1. MongoDB (Database)
- **Variable**: `MONGODB_URI`
- **How to get it**:
  1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
  2. Create a free cluster.
  3. Click "Connect" > "Drivers".
  4. Copy the connection string (e.g., `mongodb+srv://<username>:<password>@...`).
  5. Replace `<password>` with your database user password.

## 2. Google OAuth (Login)
- **Variables**: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
- **How to get it**:
  1. Go to [Google Cloud Console](https://console.cloud.google.com/).
  2. Create a project > APIs & Services > Credentials.
  3. Create OAuth Client ID (Web Application).
  4. Add Authorized Origin: `http://localhost:3000`
  5. Add Authorized Redirect URI: `http://localhost:3000/api/auth/callback/google`

## 3. Gemini AI (Interview Generation)
- **Variable**: `NEXT_PUBLIC_GEMINI_API_KEY`
- **How to get it**:
  1. Go to [Google AI Studio](https://aistudio.google.com/).
  2. Get an API Key.

---

**Action Required**:
Open `c:\Users\ACER\OneDrive\Desktop\interview\.env` and replace the placeholder values with your actual keys.
