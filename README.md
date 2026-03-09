# Inspection Floor Plan Web App

Interactive inspection app: upload a floor plan (image), drop pins (urgent/watch), attach images and notes, and manage pins on the canvas.

## Tech Stack

- **Frontend:** React, Vite, Fabric.js, TailwindCSS
- **Backend:** Node.js, Express
- **Database:** MongoDB (Mongoose)
- **Image storage:** Cloudinary

## Setup

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Environment

Copy `server/.env.example` to `server/.env` and set:

- `MONGODB_URI` – MongoDB connection string (e.g. [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) or local `mongodb://localhost:27017/inspection`)
- `CLOUDINARY_*` – Create a free [Cloudinary](https://cloudinary.com) account and add cloud name, API key, and API secret

### 3. Run

**Development (client + server):**

```bash
npm run dev
```

- Frontend: http://localhost:5173  
- API: http://localhost:3001  

**If you get "running scripts is disabled" in PowerShell:**  
Don’t use `npm run dev` in PowerShell. Use one of these instead (from the project folder):
- **`dev.bat`** – double‑click in File Explorer, or run `.\dev.bat` in a terminal (uses `npm.cmd`).
- **`run-dev.cmd`** – same as above but runs with Node only (no npm), so it works even when npm is blocked.  

**Or run separately:**

```bash
npm run dev:client   # frontend only (proxies /api to 3001)
npm run dev:server   # backend only
```

### 4. Build for production

```bash
npm run build
```

Serve the `client/dist` folder (e.g. Vercel/Netlify) and deploy the server (e.g. Heroku/DigitalOcean) with the same env vars.

## Features

- **Upload floor plan** – Drag & drop or click to upload an image (PNG, JPG, etc.).
- **Drop pins** – Click on the floor plan to add a pin. Choose **Urgent** (red) or **Watch** (yellow), add a note, and optionally attach an image.
- **Edit pins** – Click a pin to open the modal and change type, note, or image.
- **Delete pins** – Double-click a pin to delete it.
- **Persistence** – Pins and floor plans are stored in MongoDB; images are stored in Cloudinary.

## Project structure

```
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/     # FloorPlanUpload, FloorPlanView, FabricCanvas, PinModal
│   │   ├── api.ts         # API client
│   │   └── types.ts
│   └── ...
├── server/                 # Express backend
│   ├── models/FloorPlan.js
│   ├── routes/floorPlans.js
│   ├── upload.js          # Cloudinary + multer
│   └── server.js
└── package.json           # Root scripts (install:all, dev)
```

## PDF support

The UI accepts images only. To support PDF floor plans, add a server-side step that converts the first page of the PDF to an image (e.g. with `pdf-lib` + a renderer or a service) before uploading to Cloudinary.
