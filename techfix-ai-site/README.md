# TechFix AI — Laptop Service Website Project Folder

This is a ready-to-upload static web project folder designed for custom domain hosting (Netlify, Vercel, GitHub Pages, Hostinger, or cPanel).

## Folder Structure
```
techfix-ai-site/
├── index.html      # Main website (Customer View + Admin Panel + AI Features)
├── css/
│   └── style.css   # Futuristic glassmorphism & neon grid styles
├── js/
│   └── app.js      # AI Diagnostic, Smart Estimator, Tracker, Chat & Admin CRUD
└── README.md       # Deployment instructions
```

## AI & Futuristic Features Included
1. **Instant AI Symptom Diagnostic:** Analyzes customer issues (supports English/Tanglish keywords) and suggests fault type, estimated cost range, time, and auto-fills the booking form.
2. **Smart Cost Estimator:** Dynamic INR estimate calculator based on laptop brand, repair type, and doorstep service option.
3. **Live Repair Status Tracker:** Customers can track bookings using their Ticket ID (e.g., `TF-1001`) or phone number.
4. **Floating AI Assistant Chat:** Quick interactive assistant for pricing, Sunday availability, and chip-level lab inquiries.
5. **Editable Admin Panel (Default PIN: `1234`):**
   - View, update status (`New`, `Contacted`, `Completed`), or delete customer leads.
   - Edit shop name, WhatsApp/phone number, availability, service area, tagline, and PIN.
   - Add or remove services live.
   - Export all data as a JSON backup file.

## How to Upload to Your Domain
### Option 1: Netlify Drop (Fastest, Free SSL)
1. Unzip `techfix-ai-site.zip`.
2. Go to https://app.netlify.com/drop
3. Drag and drop the `techfix-ai-site` folder.
4. Connect your custom domain under **Domain settings**.

### Option 2: cPanel / Hostinger
1. Open **File Manager** → `public_html`.
2. Upload `techfix-ai-site.zip` and click **Extract**.
3. Move the contents (`index.html`, `css/`, `js/`) directly into `public_html/`.

## Important Note for Production
Currently, leads and edits are saved in the browser's `localStorage` so it works immediately with zero backend setup. When you open your full shop and want leads synced across multiple devices, connect the form to **Firebase Firestore** or **Supabase**.
