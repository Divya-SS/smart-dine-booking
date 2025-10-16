# Smart Dine Table Booking System

A comprehensive full-stack restaurant table booking application built with React, Node.js, Express, and MySQL.

## Features
- 🍽️ Restaurant browsing with advanced filters (cuisine, location, price range)
- 📅 Real-time table booking with time slot availability
- 📋 Booking management (view, cancel bookings)
- 👨‍💼 Admin dashboard for restaurant and booking management
- 🔐 JWT authentication with role-based access control
- 📱 Responsive design with Tailwind CSS
- ⚡ Fast and modern UI with React + Vite

## Tech Stack

**Frontend:**
- React 18
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- React Toastify

**Backend:**
- Node.js
- Express.js
- MySQL 8
- JWT (jsonwebtoken)
- bcryptjs
- express-validator
- CORS

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** v18 or higher ([Download](https://nodejs.org/))
- **MySQL** 8.0 or higher ([Download](https://dev.mysql.com/downloads/mysql/))
- **npm** (comes with Node.js)
- **Git** (optional, for cloning)

## Installation & Setup

### Step 1: Clone the Repository (or download)

```bash
git clone <your-repo-url>
cd smart-dine-booking
```

### Step 2: Install Dependencies

**Install Server Dependencies:**
```bash
cd server
npm install
```

**Install Client Dependencies:**
```bash
cd ../client
npm install
```

### Step 3: Database Setup

#### Option A: Using PowerShell Script (Windows - Recommended)

1. Open PowerShell as Administrator
2. Navigate to the project root
3. Run the setup script:

```powershell
.\setup-db.ps1
```

This will:
- Create the database
- Set up all tables (users, restaurants, bookings, etc.)
- Seed initial data (restaurants, admin user)

#### Option B: Manual Setup (All Platforms)

1. **Start MySQL:**
```bash
# Windows (if MySQL is in PATH)
mysql -u root -p

# Or use MySQL Workbench
```

2. **Create Database:**
```sql
CREATE DATABASE smart_dine_db;
USE smart_dine_db;
```

3. **Import Schema:**
```bash
mysql -u root -p smart_dine_db < server/database/schema.sql
```

4. **Import Seed Data:**
```bash
mysql -u root -p smart_dine_db < server/database/seed.sql
```

### Step 4: Environment Configuration

#### Server Environment Variables

Create `server/.env` file:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=smart_dine_db
DB_PORT=3306

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=24h

# CORS Configuration
CLIENT_URL=http://localhost:5174
```

**Important:** Replace `your_mysql_password` with your actual MySQL root password!

#### Client Environment Variables

Create `client/.env` file:

```env
# API Configuration
VITE_API_URL=http://localhost:5000/api
```

### Step 5: Run the Application

You need **two terminal windows** - one for backend, one for frontend.

**Terminal 1 - Start Backend Server:**
```bash
cd server
npm run dev
```

You should see:
```
Server running on port 5000
Connected to MySQL database
```

**Terminal 2 - Start Frontend Client:**
```bash
cd client
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms
➜  Local:   http://localhost:5174/
```

### Step 6: Access the Application

- **Frontend:** Open browser to `http://localhost:5174`
- **Backend API:** Running on `http://localhost:5000`
- **Health Check:** `http://localhost:5000/health`

## Default Login Credentials

### Admin Account
```
Email: admin@smartdine.com
Password: password123
```

### Customer Account
```
Email: john.doe@example.com
Password: password123
```

## Project Structure

```
smart-dine-booking/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── admin/     # Admin dashboard components
│   │   │   ├── auth/      # Authentication components
│   │   │   ├── booking/   # Booking components
│   │   │   ├── common/    # Shared components
│   │   │   └── restaurant/# Restaurant components
│   │   ├── context/       # React context (Auth)
│   │   ├── pages/         # Page components
│   │   ├── services/      # API service calls
│   │   └── utils/         # Utilities and constants
│   └── .env               # Client environment variables
│
├── server/                # Backend Node.js application
│   ├── database/          # Database scripts
│   │   ├── schema.sql    # Database schema
│   │   └── seed.sql      # Seed data
│   ├── src/
│   │   ├── config/       # Configuration files
│   │   ├── middleware/   # Express middleware
│   │   └── services/     # Business logic & routes
│   │       ├── auth/     # Authentication
│   │       ├── booking/  # Booking management
│   │       ├── restaurant/# Restaurant management
│   │       └── admin/    # Admin operations
│   └── .env              # Server environment variables
│
└── setup-db.ps1          # Database setup script (Windows)
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Restaurants
- `GET /api/restaurants` - Get all restaurants (with filters)
- `GET /api/restaurants/:id` - Get restaurant by ID
- `GET /api/restaurants/cuisines` - Get all cuisines
- `GET /api/restaurants/locations` - Get all locations
- `GET /api/restaurants/:id/slots` - Get available time slots

### Bookings
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/user` - Get user's bookings
- `GET /api/bookings/:id` - Get booking by ID
- `PATCH /api/bookings/:id/cancel` - Cancel booking

### Admin (Protected)
- `GET /api/admin/restaurants` - Manage restaurants
- `POST /api/admin/restaurants` - Create restaurant
- `GET /api/admin/bookings` - View all bookings
- `PATCH /api/admin/bookings/:id` - Update booking status

## Troubleshooting

### CORS Errors

If you see CORS errors in the browser console:

1. **Check if both servers are running:**
   - Backend: `http://localhost:5000`
   - Frontend: `http://localhost:5174`

2. **Verify environment variables:**
   - Check `server/.env` has `CLIENT_URL=http://localhost:5174`
   - Check `client/.env` has `VITE_API_URL=http://localhost:5000/api`

3. **Restart both servers** after changing .env files

4. **Port mismatch:** If your Vite runs on a different port (e.g., 5173), update:
   - `server/.env`: Change `CLIENT_URL`
   - The server already supports ports 5173 and 5174

### Database Connection Issues

```
Error: Access denied for user 'root'@'localhost'
```
**Solution:** Update `DB_PASSWORD` in `server/.env` with your MySQL password

```
Error: Cannot connect to MySQL server
```
**Solution:** 
- Make sure MySQL is running
- Check `DB_HOST` and `DB_PORT` in `server/.env`
- Verify firewall isn't blocking port 3306

### Cannot Find Module Errors

```
Error: Cannot find module 'express'
```
**Solution:** Run `npm install` in both `client/` and `server/` directories

## Development Commands

### Backend
```bash
npm run dev      # Run with nodemon (auto-restart)
npm start        # Run in production mode
```

### Frontend
```bash
npm run dev      # Run development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Environment Variables Reference

### Server (.env)

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment | `development` |
| `DB_HOST` | MySQL host | `localhost` |
| `DB_USER` | MySQL user | `root` |
| `DB_PASSWORD` | MySQL password | - |
| `DB_NAME` | Database name | `smart_dine_db` |
| `DB_PORT` | MySQL port | `3306` |
| `JWT_SECRET` | JWT signing secret | - |
| `JWT_EXPIRE` | Token expiration | `24h` |
| `CLIENT_URL` | Frontend URL | `http://localhost:5174` |

### Client (.env)

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `http://localhost:5000/api` |

## License

ISC

## Support

For issues and questions, please create an issue in the repository.

