# KaamSetu Technical Documentation 📄

This document provides a detailed technical overview of the KaamSetu architecture, data models, and API logic.

---

## 🏗️ Architecture Overview

KaamSetu follows the **MERN** (MongoDB, Express, React, Node) stack architecture with a clear separation of concerns:

- **Frontend**: A Single Page Application (SPA) built with React 19 and Vite. State is managed via React Context API to handle authentication globally.
- **Backend**: A RESTful API built with Express.js. It uses JWT (JSON Web Tokens) for stateless authentication.
- **Database**: MongoDB Atlas is used for persistence, with Mongoose as the ODM for schema validation and relationships.

---

## 🗄️ Data Models (Mongoose)

### **1. User Model**
Stores information for both Workers and Employers.
- `name`: String (Required)
- `email`: String (Unique, Required)
- `password`: String (Hashed via Bcrypt)
- `role`: Enum ['worker', 'employer']
- `skills`: [String] (Used for matching)
- `rating`: Number (Default 0)

### **2. Job Model**
Represents a job posting created by an Employer.
- `title`: String
- `description`: String
- `category`: String (e.g., 'farm', 'maid', 'cook')
- `payment`: Number
- `date`: Date
- `location`: { addressText: String, coordinates: [Number] }
- `employerId`: ObjectID (Ref: User)
- `status`: Enum ['open', 'in-progress', 'completed']

### **3. Booking Model**
Manages the relationship between a Worker and a Job.
- `jobId`: ObjectID (Ref: Job)
- `workerId`: ObjectID (Ref: User)
- `employerId`: ObjectID (Ref: User)
- `status`: Enum ['pending', 'accepted', 'rejected', 'completed']

---

## 🔒 Authentication Flow

KaamSetu uses a secure JWT-based flow:
1. **Registration**: User provides details and role. Password is hashed before saving.
2. **Login**: Backend verifies credentials and signs a JWT token containing the `userId` and `role`.
3. **Middleware**: All private routes pass through the `protect` middleware, which verifies the token in the `Authorization` header.
4. **Context**: The React `AuthContext` stores the user object and handles automatic login by fetching `/api/auth/me` if a token exists in local storage.

---

## 📡 API Documentation

### **Authentication (`/api/auth`)**
- `POST /register`: Creates a new user.
- `POST /login`: Returns a JWT token and user details.
- `GET /me`: Returns the current user's profile (Requires Auth).

### **Jobs (`/api/jobs`)**
- `GET /`: Lists all jobs (Optional filtering by `category`).
- `GET /:id`: Detailed view of a single job.
- `POST /`: Creates a new job (Employer only).
- `GET /recommended`: Finds jobs where `category` matches the worker's `skills`.

### **Bookings (`/api/bookings`)**
- `POST /`: Worker requests to book a job.
- `GET /`: Lists related bookings for the current user.
- `PATCH /:id`: Employer accepts or rejects the booking request.

---

## 🌍 Matching Logic

KaamSetu implements two types of matching:
1. **Skill-based**: The `getRecommendedJobs` controller filters jobs where the `category` matches the worker's stored `skills`.
2. **Location-based**: Uses MongoDB's `$geoWithin` operator to find jobs within a sphere radius (km) of a worker's coordinates.

---

## 🎨 UI/UX Design System

- **Colors**: Primary (Emerald-500), Secondary (Sky-500), Accent (Amber-500).
- **Typography**: Inter (Modern, Clean Sans-serif).
- **Icons**: Lucide React for consistent, lightweight iconography.
- **Layouts**: Mobile-first grid systems using Tailwind's responsive utilities.

---
*Last Updated: April 2026*
