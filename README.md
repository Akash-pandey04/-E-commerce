# Moderno — Premium Men's Fashion E-Commerce Store

Moderno is a luxury, fully responsive Men's Fashion E-Commerce application. It is built using a modern full-stack architecture featuring a **Vite + React** frontend and a **Node.js + Express** backend, backed by **MongoDB**. 

---

## 🌟 Key Features

* **Elegant Slate Dark Theme**: Modernized, high-end Slate color palette styling with smooth transitions, custom animations, and clean layouts.
* **Smart User Address Prompting**: Logs in users and enforces filling out a shipping profile before checkout. Nagoya/Delhi Indian PIN code lookup automatically auto-populates City and State.
* **Isolated User Carts**: User shopping carts are scoped directly to the logged-in user (`moderno_cart_${userId}`) and synchronize on login, preventing cross-user cart pollution.
* **Welcome Newsletter Emails**: Integrated with the Resend API to send elegant HTML confirmation emails with coupon codes when users subscribe to the newsletter.
* **Hybrid Database Configuration**: Auto-connects to MongoDB Atlas, falling back to a seeded in-memory MongoDB server (`mongodb-memory-server`) if the remote database is unreachable.
* **Rich Product Experience**: Interactive product catalog with search, multi-layered filtering, quick view modals, sliders, responsive shopping cart, and a full checkout workflow.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React (Vite-based)
- **Routing**: `wouter`
- **Styling**: Tailwind CSS & Vanilla CSS Variables
- **State Management & Queries**: React Query (`@tanstack/react-query`)
- **Forms & Validation**: `react-hook-form` + `zod`
- **Animation**: `framer-motion`

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose ORM)
- **Emails**: Resend API Integration
- **Authentication**: JWT & OTP verification

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Akash-pandey04/-E-commerce.git
   cd -E-commerce
   ```

2. **Configure Environment Variables**:
   In the `server` directory, create a `.env` file:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   RESEND_API_KEY=your_resend_api_key
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   ```
   *(Note: If no MONGO_URI is supplied, the server automatically starts a local in-memory database server and seeds it with demo products).*

3. **Install Dependencies & Start Backend Server**:
   ```bash
   cd server
   npm install
   npm run dev
   ```
   The backend server will run on `http://localhost:5000`.

4. **Install Dependencies & Start Frontend App**:
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```
   The Vite client application will run on `http://localhost:5173`.

---

## 📂 Project Directory Structure

```text
├── frontend/             # Vite + React Client App
│   ├── src/
│   │   ├── components/   # Reusable UI components & modals
│   │   ├── context/      # Auth, Cart, and Wishlist context providers
│   │   ├── pages/        # Route pages (Home, Shop, Checkout, Profile)
│   │   ├── services/     # REST API wrapper functions
│   │   └── index.css     # Design tokens & Global Styles
│   └── package.json
│
└── server/               # Express API Backend
    ├── config/           # Database & Cloudinary initializations
    ├── controllers/      # Route handler controllers (Auth, Order, Products)
    ├── models/           # Mongoose schemas (User, Product, Order)
    ├── routes/           # API router endpoints
    ├── utils/            # Email services, APIs, and error wrappers
    └── server.js         # Express main entrypoint
```

---

## 📄 License
This project is licensed under the MIT License.
