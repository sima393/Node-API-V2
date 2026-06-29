# Node.js Product CRUD API

A simple and scalable Node.js REST API for managing products with MongoDB integration.

## Features

- ✅ Create, Read, Update, Delete (CRUD) products
- ✅ MongoDB integration with Mongoose
- ✅ Express.js framework
- ✅ Error handling middleware
- ✅ CORS support
- ✅ 404 error responses for missing products
- ✅ Static file serving for frontend

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB)

## Installation

# MERN Product Management — README

This repository contains a full-stack MERN (MongoDB, Express, React, Node.js) product management app. The backend lives in the `node API` folder and the React learning frontend lives in `React-frontend/Client`.

**Purpose:** teach how React calls an Express API (GET, POST, PUT, DELETE) while also providing a working HTML admin UI served by the backend for quick testing.

## Project Structure

- `node API/` — Express backend, Mongoose models, and a static HTML frontend (`public/index.html`).
  - `server.js` — Express server and DB connection
  - `routes/productRoute.js` — API routes
  - `controllers/productController.js` — CRUD handlers
  - `models/productModel.js` — Mongoose schema
  - `public/` — static HTML UI (served by backend)

- `React-frontend/Client/` — React app built with Vite (dev server on port `5173`).
  - `src/pages/HomePage.jsx` — Dashboard and stats
  - `src/pages/CreatePage.jsx` — Product form and list (CRUD)
  - `src/App.jsx` — App root + navigation

## Prerequisites

- Node.js (16+ recommended)
- npm (bundled with Node)
- MongoDB (local or Atlas URI)

## Environment

Create a `.env` file inside `node API` with the following values:

```
MONGO_URI=<your_mongo_connection_string>
PORT=3000
```

## Install & Run (local)

Open two terminals and run backend and frontend separately.

Backend (API + static HTML):

```powershell
cd "c:\Users\LENOVO\OneDrive\Desktop\node API"
npm install
npm start
```

Backend will start on `http://localhost:3000/`. The API root is `http://localhost:3000/api/products` and the backend also serves the static HTML admin UI at `/`.

Frontend (React dev server):

```powershell
cd "c:\Users\LENOVO\OneDrive\Desktop\React-frontend\Client"
npm install
npm run dev
```

Vite serves the React app on `http://localhost:5173/` (or `http://127.0.0.1:5173`). If `localhost:5173` is blank or 404, try `http://127.0.0.1:5173` or restart with:

```powershell
npm run dev -- --host 127.0.0.1
```

## API Endpoints

- `GET /api/products` — list all products
- `GET /api/products/:id` — get a single product
- `POST /api/products` — create product (body JSON: `{ name, quantity, price, image }`)
- `PUT /api/products/:id` — update product
- `DELETE /api/products/:id` — delete product

## Quick Verification

1. Start backend and confirm the console logs `✅ MongoDB connected` and `🚀 Server running on port 3000`.
2. Start frontend and confirm Vite reports `Local: http://localhost:5173/`.
3. Use the React UI (or the backend `http://localhost:3000/`) to create, edit, and delete products. All actions use the API.

## Troubleshooting

- If Vite binds to IPv6 `::1`, `localhost:5173` may not resolve; use `http://127.0.0.1:5173` or restart Vite with `--host 127.0.0.1`.
- If MongoDB connection fails, verify `MONGO_URI` and network access.
- If a port is already in use, either kill the process or change the port in `.env` (backend) or use Vite host/port flags (frontend).

## Sample image URL (house)

Use this image URL for testing product image fields:

https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80

## Suggested next steps

- Add a `seed` script to populate example products for demos.
- Add backend validation and clearer error responses.
- Build the React app for production (`npm run build`) and serve the static output from Express.

---

If you want, I can add a `seed` script and a short `README` inside `React-frontend/Client` as well.

## Contributing

Feel free to fork and submit pull requests.

## License

ISC
