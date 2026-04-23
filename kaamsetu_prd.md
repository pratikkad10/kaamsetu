# 📋 Product Requirements Document (PRD)

## KaamSetu – Worker & Farmer Connection Platform

**Version:** 1.0
**Author:** Product + MERN Developer Perspective
**Date:** April 2026
**Tech Stack:** MongoDB · Express.js · React.js · Node.js

---

# 1. Product Overview

KaamSetu is a location-based job marketplace designed to connect **unorganized workers** with **employers** in both rural and urban areas.

The platform enables:

* Farmers to find labor for agricultural work
* Households to hire domestic workers
* Workers to find daily and seasonal jobs

### 🎯 Goal

To build a **fast, simple, and reliable platform** for job matching based on:

* Location
* Skills
* Availability

---

# 2. Problem Statement

In India:

### Rural Problems:

* Farmers cannot find workers for:

  * Cotton picking
  * Harvesting
  * Weeding

### Urban Problems:

* Difficulty in finding:

  * Maids
  * Cleaners
  * Cooks

### Seasonal Problems:

* Diwali → Faral preparation workers needed
* Summer → Papad, pickle, chips preparation

👉 No unified platform exists to solve all these problems.

---

# 3. Objectives

* Connect workers and employers efficiently
* Provide quick worker availability
* Reduce unemployment
* Digitize unorganized labor sector
* Support rural and urban workforce

---

# 4. Core Features

| #  | Feature                  | Priority    |
| -- | ------------------------ | ----------- |
| 1  | OTP-based Authentication | 🔴 Critical |
| 2  | Worker Profile & Skills  | 🔴 Critical |
| 3  | Job Posting              | 🔴 Critical |
| 4  | Location-based Matching  | 🔴 Critical |
| 5  | Booking System           | 🔴 Critical |
| 6  | Ratings & Reviews        | 🟠 High     |
| 7  | Chat / Call              | 🟠 High     |
| 8  | Seasonal Jobs            | 🟠 High     |
| 9  | Multi-language Support   | 🟡 Medium   |
| 10 | Payment Integration      | 🟡 Medium   |

---

# 5. User Personas

### 👨‍🌾 Farmer

* Needs workers quickly
* Low technical knowledge

### 👷 Worker

* Needs daily income
* Prefers simple UI

### 🏠 Household User

* Needs trusted workers
* Relies on ratings

---

# 6. User Stories

### Authentication

* User can register/login using mobile OTP

### Employer

* Can post jobs with details (location, payment, date)
* Can search and book workers

### Worker

* Can add skills (farming, cooking, cleaning)
* Can accept/reject jobs
* Can track earnings

### Matching

* System suggests workers based on location + skills

---

# 7. Product Flow

Employer posts job
→ System finds nearby workers
→ Workers receive request
→ Worker accepts
→ Booking confirmed
→ Work completed
→ Rating + Payment

---

# 8. Technical Architecture (MERN)

### Frontend (React)

* React + Tailwind CSS
* Axios for API calls
* Context API for state management

### Backend (Node + Express)

* REST API
* JWT Authentication
* Middleware for security

### Database (MongoDB)

### Additional Services

* Google Maps API (location)
* Firebase/Twilio (OTP)
* WebSockets (real-time updates)

---

# 9. Database Design

### Users Collection

* _id
* name
* phone
* role (worker/employer)
* language

### Worker Profile

* userId
* skills (array)
* availability
* rating
* totalJobs

### Jobs

* _id
* employerId
* title
* description
* location (GeoJSON)
* payment
* date
* status

### Bookings

* _id
* jobId
* workerId
* status

### Ratings

* fromUser
* toUser
* rating
* review

---

# 10. API Endpoints

| Method | Endpoint           | Description   |
| ------ | ------------------ | ------------- |
| POST   | /api/auth/register | Register user |
| POST   | /api/auth/login    | OTP login     |
| GET    | /api/users/profile | Get user      |
| POST   | /api/jobs          | Create job    |
| GET    | /api/jobs/nearby   | Nearby jobs   |
| POST   | /api/bookings      | Book worker   |
| PATCH  | /api/bookings/:id  | Accept/Reject |
| POST   | /api/ratings       | Submit rating |

---

# 11. Matching Logic

Workers are suggested based on:

* Distance
* Skill match
* Availability
* Rating

### Basic Formula:

Score = Distance + SkillMatch + Rating

---

# 12. Non-Functional Requirements

### Performance

* Fast job search (<2 seconds)
* Real-time updates

### Security

* OTP authentication
* JWT tokens
* Input validation

### Usability

* Mobile-first design
* Simple UI for low-tech users

---

# 13. Project Plan

### Phase 1 (Days 1–3)

* Setup MERN project
* Database schema

### Phase 2 (Days 4–10)

* Backend APIs
* Authentication
* Job & booking system

### Phase 3 (Days 11–18)

* Frontend UI
* Integration

### Phase 4 (Days 19–22)

* Real-time features
* UI polish

### Phase 5 (Days 23–25)

* Deployment (Vercel + Render)

---

# 14. Advantages

* Solves real-world problem
* Creates job opportunities
* Saves time
* Scalable across India

---

# 15. Disadvantages

* Requires internet access
* Trust issues
* Payment challenges

---

# 16. Future Scope

* Voice-based search
* Worker verification
* Government integration
* Skill training system

---

# 17. Viva Explanation

“KaamSetu is a MERN-based platform that connects unorganized workers with employers using location-based matching and real-time job booking. It includes a unique seasonal job feature and focuses on simplicity and accessibility for rural and urban users.”

---
