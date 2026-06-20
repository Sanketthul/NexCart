# 🛒 ShopKart — MERN Stack E-Commerce Website

Complete e-commerce website banवलाय **MongoDB + Express + React + Node.js (MERN)** वापरून.
यात आहे: User **Signup/Login** (JWT auth), Product listing, Product details + reviews,
Cart, Checkout, Order history, आणि एक **Admin Dashboard** (products add/edit/delete,
orders manage करायला).

---

## 📁 Project Structure

```
mern-ecommerce/
├── backend/      → Node.js + Express + MongoDB API
└── frontend/     → React (Vite) website
```

---

## ✅ Project run करण्याआधी काय लागेल (Prerequisites)

1. **Node.js** (v18 किंवा त्यापुढची version) — [nodejs.org](https://nodejs.org) वरून install करा.
   टर्मिनल मध्ये check करा: `node -v`
2. **MongoDB** — दोन पर्याय आहेत:
   - **Option A (सोपं, recommended): MongoDB Atlas (Free Cloud Database)**
     - [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) वर free account बनवा
     - एक free cluster create करा, मग "Connect" → "Drivers" मधून connection string copy करा
     - तो connection string `backend/.env` मधल्या `MONGO_URI` मध्ये टाका
   - **Option B: Local MongoDB**
     - [mongodb.com/try/download/community](https://www.mongodb.com/try/download/community) वरून install करा
     - install केल्यावर ते आपोआप `mongodb://127.0.0.1:27017` वर चालतं (हेच default `.env` मध्ये दिलंय)
3. **VS Code** — code editor (तुमच्याकडे आधीच आहे असं वाटतंय 🙂)

---

## 🚀 Run कसं करायचं (Step by Step)

### Step 1: Files extract करा
Zip file extract करा आणि folder VS Code मध्ये उघडा (`File → Open Folder`).

### Step 2: Backend setup

VS Code च्या टर्मिनल मध्ये (`Terminal → New Terminal`):

```bash
cd backend
npm install
```

मग `.env.example` फाईलची copy बनवून नाव `.env` ठेवा:

```bash
cp .env.example .env
```

(Windows वर `cp` काम करत नसेल तर file manually copy-paste करून rename करा)

`.env` फाईल उघडून तुमचा MongoDB connection string टाका (वर सांगितल्याप्रमाणे).

आता **sample products + demo users** टाकण्यासाठी (हे optional आहे, पण testing साठी खूप उपयोगी):

```bash
npm run seed
```

यामुळे २ demo accounts आणि ८ sample products तयार होतील:
- **Admin login:** `admin@example.com` / `admin123`
- **User login:** `user@example.com` / `user1234`

आता backend server start करा:

```bash
npm run dev
```

टर्मिनलमध्ये दिसेल: `🚀 Server running on http://localhost:5000` — म्हणजे backend ready आहे.

### Step 3: Frontend setup

एक **नवीन टर्मिनल** उघडा (backend चालू ठेवूनच):

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

टर्मिनलमध्ये एक link दिसेल — साधारण `http://localhost:5173`. ती link Ctrl+Click करा किंवा
browser मध्ये उघडा.

🎉 **तुमची website आता पूर्ण चालू आहे!**

---

## 🔑 Demo Logins (seed केल्यानंतर)

| Role  | Email               | Password  |
|-------|---------------------|-----------|
| Admin | admin@example.com   | admin123  |
| User  | user@example.com    | user1234  |

Admin ने login केल्यावर navbar मध्ये "Admin Dashboard" दिसेल — तिथून products
add/edit/delete करता येतील आणि orders चा status update करता येईल.

---

## 🧩 Features

- ✅ User Registration & Login (JWT token-based authentication, password hashing)
- ✅ Protected routes (login नसेल तर checkout/orders/profile बघता येणार नाही)
- ✅ Admin role (फक्त admin ला product add/edit/delete + order status change करता येतं)
- ✅ Product listing — search, category filter, pagination
- ✅ Product detail page — reviews & ratings
- ✅ Cart (localStorage मध्ये save होतं, refresh केलं तरी राहतं)
- ✅ Checkout — shipping address + payment method
- ✅ Order history + order detail page
- ✅ Fully responsive design (mobile, tablet, desktop)

---

## 🛠 Tech Stack

**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt.js
**Frontend:** React 18, Vite, React Router, Axios, react-icons

---

## ❓ Common Problems

**"Could not load products" असं दिसतंय:**
→ Backend server चालू आहे का check करा (`npm run dev` backend folder मध्ये).
→ `frontend/.env` मधला `VITE_API_URL` बरोबर आहे का बघा (`http://localhost:5000/api`).

**MongoDB connect होत नाहीये:**
→ `backend/.env` मधला `MONGO_URI` बरोबर टाकलाय का चेक करा.
→ Local MongoDB वापरत असाल तर MongoDB service चालू आहे का बघा.

**Port आधीच वापरात आहे असा error:**
→ `backend/.env` मध्ये `PORT` बदला (उदा. 5001), आणि `frontend/.env` मधला
`VITE_API_URL` पण त्यानुसार update करा.

---

Made with ❤️ using the MERN stack.
