# ShopKart — MERN Stack E-Commerce Website

ShopKart is a full-stack e-commerce web application built using the MERN stack: MongoDB, Express.js, React.js, and Node.js.

## Features

* User registration and login with JWT authentication
* Product listing and product details
* Shopping cart functionality
* Checkout and order placement
* Order history
* Admin dashboard for managing products and orders
* Responsive UI for desktop and mobile devices

## Project Structure

```text
mern-ecommerce/
├── backend/      # Node.js, Express.js, MongoDB API
└── frontend/     # React + Vite frontend
```

## Tech Stack

**Frontend:** React.js, Vite, CSS, Axios, React Router
**Backend:** Node.js, Express.js, MongoDB, Mongoose
**Authentication:** JWT, bcrypt.js
**Database:** MongoDB

## How to Run the Project Locally

### Backend

```bash
cd backend
npm install
npm run dev
```

Backend will run on:

```text
http://localhost:5000
```

### Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on:

```text
http://localhost:5173
```

## Environment Variables

Create a `.env` file inside the `backend` folder and add:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mern_ecommerce
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

## Author

**Sujata Deokar**
