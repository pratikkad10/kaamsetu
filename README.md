# KaamSetu 🤝
### *Connecting Bharat's Workforce to Opportunities*

KaamSetu is a modern MERN-stack platform designed to bridge the gap between unorganized sector workers (farm labor, maids, cooks, etc.) and employers. It features location-based matching, real-time job booking, and a professional dashboard for both roles.

---

## 🚀 Features

- **Dual Dashboard**: Specific interfaces for Workers and Employers.
- **Job Matching**: Intelligent filtering based on skills/categories and location.
- **Booking System**: Streamlined workflow from "Request" to "Job Completion".
- **Responsive UI**: Built with Tailwind CSS V4 for a premium, fast experience.
- **Secure Auth**: JWT-based authentication with protected route logic.

---

## 🛠️ Tech Stack

**Frontend:**
- React 19 (Vite)
- Tailwind CSS V4
- Axios (API Integration)
- Context API (State Management)
- Lucide React (Icons)

**Backend:**
- Node.js & Express.js
- MongoDB (Atlas)
- Mongoose (ORM)
- JWT & BcryptJS (Security)

---

## 📦 Project Structure

```text
kaamsetu/
├── client/           # React Frontend (Vite)
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── context/     # Auth & State
│   │   ├── pages/       # Dashboard, Home, Auth
│   │   └── services/    # Axios instance
├── server/           # Express Backend
│   ├── config/       # DB Connection
│   ├── models/       # Mongoose Schemas (User, Job, Booking)
│   ├── routes/       # API Endpoints
│   └── controllers/  # Business Logic
```

---

## ⚙️ Setup & Installation

### **Prerequisites**
- Node.js (v18+)
- MongoDB Atlas account or Local MongoDB
- npm or yarn

### **1. Environment Setup**
Create a `.env` file in the **server** directory:
```env
PORT=5000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_super_secret_key
NODE_ENV=development
```

### **2. Install Dependencies**
```bash
# In the root directory
cd server && npm install
cd ../client && npm install
```

### **3. Running the App**
Open two terminals:

**Terminal 1 (Backend):**
```bash
cd server
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd client
npm run dev
```

---

## 🛣️ API Endpoints (Quick Reference)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register User (Worker/Employer) |
| `POST` | `/api/auth/login` | User Login & Token Generation |
| `GET` | `/api/jobs` | Fetch all available jobs |
| `POST` | `/api/jobs` | Create a new job (Employer only) |
| `POST` | `/api/bookings` | Book a job (Worker only) |
| `PATCH` | `/api/bookings/:id` | Update status (Accept/Reject) |

---

## 🛡️ License
Distributed under the MIT License. See `LICENSE` for more information.

---
*For Bharat by KaamSetu Team.*
