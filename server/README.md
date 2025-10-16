# Smart Dine Backend

Node.js + Express + MySQL backend for Smart Dine Table Booking System.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment:
```bash
cp .env.example .env
```

Edit `.env` with your MySQL credentials.

3. Set up database:
```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```

4. Run:
```bash
npm run dev
```

Server runs on http://localhost:5000

## API Routes

- /api/auth - Authentication
- /api/restaurants - Restaurants
- /api/bookings - Bookings
- /api/admin - Admin operations

See main README for full API documentation.

