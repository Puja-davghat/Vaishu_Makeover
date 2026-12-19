<div align="center">

# 💄 Vaishnavi Makeover Artist — MERN Portfolio

**Luxury, mobile-first portfolio and booking web application for Vaishnavi Makeover Artist (Maharashtra, India).**

![MongoDB](https://shields.io)
![Express.js](https://shields.io)
![React](https://shields.io)
![Node.js](https://shields.io)
![Vite](https://shields.io)

[✨ Features](#-features) • [🏗️ Project Structure](#-project-structure) • [🛠️ Tech Stack](#-tech-stack) • [🔌 API Endpoints](#-api-endpoints) • [🚀 Quick Start](#-quick-start)

</div>

---

## ✨ Key Features

* 🎨 **Editorial Hero Section:** Luxury typography (`Cormorant Garamond` italic + `Jost`), floating blurred berry/rose/gold colour blobs, and instant **WhatsApp** & **Instagram** CTAs.
* 💅 **Curated Services (5 Cards, Price-Free):** *Makeup Artist, Mehndi Artist, Saree Drapist, Beautician,* and *Hairdresser* — each with a direct **"Ask for price on WhatsApp"** button pre-filled with the selected service name, plus one-click appointment pre-fill.
* 🖼️ **Instagram & Photo Masonry Gallery:** Shared category filter chips (`Mehndi`, `Nail Art`, `Wedding`, `Bridal Makeup`, `Party Makeup`, `Hair`, `Saree Draping`, plus `All`), official lazy-loaded Instagram embeds (`embed.js`), uploaded/studio photos with lightbox, friendly *"Posts coming soon"* empty tiles, and a **"Follow on Instagram"** CTA.
* 🔐 **Artist Admin Studio (`#admin`):** JWT-authenticated dashboard to add single or bulk Instagram post/reel links, upload studio photos (`multer`), delete posts/photos, and toggle **"Open posts on Instagram"** (persisted in MongoDB `Settings`).
* ⭐ **Verified Client Reviews:** Dynamic star-rating breakdown and MongoDB-backed client review submission form.
* 📅 **Smart Appointment Booking:** Captures name, phone, service, preferred date, and notes in MongoDB with an optional instant **WhatsApp** follow-up trigger.
* 📞 **Floating Quick-Action Bar:** Fixed left-edge direct call button (`+91 87672 38546`) and fixed right-edge green WhatsApp button for effortless mobile conversions.

---

## 🏗️ Project Structure

```text
VaishuMakeup-Artist/
├── 📁 client/                      # React 18 + Vite Frontend
│   ├── 📁 public/gallery/          # Bespoke SVG gallery assets
│   ├── 📁 src/
│   │   ├── 📁 api/                 # REST & JWT client helpers
│   │   ├── 📁 components/          # Hero, Services, Gallery, Lightbox, AdminDashboard, Booking, Reviews
│   │   ├── 📁 data/                # Brand links & fallback data
│   │   ├── 📁 styles/              # Bespoke luxury CSS & animations
│   │   └── 📄 App.jsx              # Main app & #admin hash routing
│   └── 📄 package.json
│
├── 📁 server/                      # Express.js + Node.js Backend
│   ├── 📁 src/
│   │   ├── 📁 config/              # MongoDB connection helper
│   │   ├── 📁 data/                # Shared CATEGORIES & default seed data
│   │   ├── 📁 middleware/          # JWT admin auth middleware
│   │   ├── 📁 models/              # Mongoose schemas (Post, Settings, GalleryItem, Service, Review, Booking)
│   │   ├── 📁 routes/              # REST API route handlers (posts, admin/settings, portfolio, reviews, bookings)
│   │   ├── 📄 seed.js              # Initial portfolio database seeder
│   │   └── 📄 index.js             # Express server & MongoDB connection
│   ├── 📄 server.js                # Entrypoint alias importing src/index.js
│   ├── 📄 .env                     # Environment configuration (ignored in Git)
│   └── 📄 package.json
│
├── 📄 .gitignore
├── 📄 package.json                 # Root scripts for running client & server together
└── 📄 README.md
```

---

## 🛠️ Tech Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend** | React 18, Vite, Custom Responsive CSS, `lucide-react` Icons, Instagram `embed.js` |
| **Backend** | Node.js, Express.js, JWT (`jsonwebtoken`), `multer` File Uploads, CORS, Helmet |
| **Database** | MongoDB, Mongoose ODM (Atlas Cloud / Local) |
| **Deployment** | Vercel (Frontend & Serverless Backend) |

---

## 🔌 REST API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Check server & MongoDB connection status |
| `GET` | `/api/categories` | Public | Fetch shared gallery/post category list |
| `GET` | `/api/services` | Public | Fetch all makeover & beauty service cards |
| `GET` | `/api/posts?category=...` | Public | Fetch Instagram posts (newest first) |
| `GET` | `/api/gallery?category=...` | Public | Fetch uploaded & studio gallery photos |
| `GET` | `/api/settings` | Public | Fetch gallery display settings (`openPostsOnInstagram`) |
| `GET` / `POST` | `/api/reviews` | Public | Fetch client testimonials or submit a new review |
| `GET` / `POST` | `/api/bookings` | Public | Submit a new appointment booking request |
| `POST` | `/api/admin/login` | Public | Authenticate admin password and receive JWT |
| `POST` | `/api/posts` | Admin JWT | Add one validated Instagram post/reel URL |
| `POST` | `/api/posts/bulk` | Admin JWT | Bulk-import an array of Instagram URLs under one category |
| `DELETE` | `/api/posts/:id` | Admin JWT | Delete a saved Instagram post |
| `PUT` | `/api/settings` | Admin JWT | Toggle `"Open posts on Instagram"` setting in MongoDB |
| `POST` / `DELETE` | `/api/gallery` | Admin JWT | Upload or remove studio gallery photos (`multer`) |

---

## 🚀 Quick Start

### 1️⃣ Database & Environment Setup
Ensure MongoDB is running locally or configure your **MongoDB Atlas URI**, `JWT_SECRET`, and `ADMIN_PASSWORD` inside `server/.env`.

### 2️⃣ Install Dependencies
```bash
npm install
npm run install:all
```

### 3️⃣ Seed Initial Portfolio Data
*(Auto-seeds on first server boot if collections are empty)*
```bash
npm run seed
```

### 4️⃣ Run Development Servers
*(Starts Express API on `:5000` + Vite React app on `:5173`)*
```bash
npm run dev
```

### 5️⃣ Manage Instagram Posts (`#admin`)
1. Open `http://localhost:5173/#admin` (or click **Artist Admin** in the footer).
2. Sign in with `ADMIN_PASSWORD` from `server/.env` (default in `.env`: `vaishnavi-admin`).
3. Add single or bulk Instagram post/reel links (`https://www.instagram.com/p/<id>/` or `/reel/<id>/`), upload photos, or toggle **Open posts on Instagram**.

---

## 🔐 Environment Variables (`server/.env`)

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/vaishnavi_makeover?retryWrites=true&w=majority
CLIENT_ORIGIN=http://localhost:5173
JWT_SECRET=change-this-to-a-long-random-secret
ADMIN_PASSWORD=change-this-admin-password
```

---

<div align="center">

### 👩‍💻 Developed by **Puja Davghat**
*Crafted with ❤️ for Vaishnavi Makeover Artist*

</div>
