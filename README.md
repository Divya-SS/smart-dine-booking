# Smart Dine Table Booking System

A comprehensive full-stack restaurant table booking application built with React, Node.js, Express, and MySQL.

## Quick Start

### Prerequisites
- Node.js v18+
- MySQL 8+
- npm

### Installation

1. Backend:
```bash
cd server
npm install
cp .env.example .env
```

2. Frontend:
```bash
cd client
npm install
cp .env.example .env
```

3. Database:
```bash
mysql -u root -p < server/database/schema.sql
mysql -u root -p < server/database/seed.sql
```

### Run

Backend:
```bash
cd server && npm run dev
```

Frontend:
```bash
cd client && npm run dev
```

## Default Admin
Email: admin@smartdine.com
Password: password123

## Features
- Restaurant browsing with filters
- Real-time table booking
- Booking management
- Admin dashboard
- JWT authentication
- Responsive design

## Tech Stack
React + Vite + Tailwind CSS + Node.js + Express + MySQL + JWT

