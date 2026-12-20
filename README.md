# PrepZen — Lovable + Firebase Starter Project

Pre-configured React + Vite + Tailwind + Firebase (`prepzen-e7649`) starter repo.

## 1. Push to GitHub & Import into Lovable
```bash
unzip prepzen-lovable-starter.zip
cd prepzen-lovable-starter
git init
git add .
git commit -m "Initial PrepZen starter with Firebase config"
# Create an empty repo on GitHub named `prepzen`, then:
git remote add origin https://github.com/<your-username>/prepzen.git
git branch -M main
git push -u origin main
```
Then open **Lovable** → **Import from GitHub** (or connect your repo) and paste the master PrepZen prompt to expand the full UI, 3D flashcards, and 7-day revision scheduler on top of this working Firebase foundation.

## 2. Run Locally
```bash
npm install
npm run dev
```

## 3. Deploy to Firebase Hosting (₹0/month)
```bash
npm run build
npm install -g firebase-tools
firebase login
firebase deploy --only hosting
```
Live URL: `https://prepzen-e7649.web.app`
