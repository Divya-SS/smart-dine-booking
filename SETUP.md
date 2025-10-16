# Quick Setup Guide

## 🚀 Quick Start (5 Minutes)

### 1. Install Dependencies

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Create Environment Files

**Create `server/.env`:**
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=smart_dine_db
DB_PORT=3306
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=24h
CLIENT_URL=http://localhost:5174
```

**Create `client/.env`:**
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Setup Database

**Option 1: PowerShell Script (Windows)**
```powershell
.\setup-db.ps1
```

**Option 2: Manual**
```bash
mysql -u root -p
```
```sql
CREATE DATABASE smart_dine_db;
USE smart_dine_db;
SOURCE server/database/schema.sql;
SOURCE server/database/seed.sql;
```

### 4. Run the Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### 5. Open in Browser

Navigate to: `http://localhost:5174`

**Login with:**
- Email: `admin@smartdine.com`
- Password: `password123`

---

## 🔧 Common Issues

### CORS Error
**Problem:** `Access to XMLHttpRequest has been blocked by CORS policy`

**Solution:**
1. Check `server/.env` has `CLIENT_URL=http://localhost:5174`
2. Check your client is running on port 5174
3. Restart the server after changing `.env`

### Database Connection Failed
**Problem:** `Error: Access denied for user 'root'@'localhost'`

**Solution:** Update `DB_PASSWORD` in `server/.env` with your MySQL password

### Module Not Found
**Problem:** `Error: Cannot find module 'express'`

**Solution:** 
```bash
cd server
npm install

cd ../client
npm install
```

---

## 📝 Environment Variables Checklist

### Server (.env)
- [ ] `PORT=5000`
- [ ] `DB_HOST=localhost`
- [ ] `DB_USER=root`
- [ ] `DB_PASSWORD=` *(your MySQL password)*
- [ ] `DB_NAME=smart_dine_db`
- [ ] `JWT_SECRET=` *(your secret key)*
- [ ] `CLIENT_URL=http://localhost:5174`

### Client (.env)
- [ ] `VITE_API_URL=http://localhost:5000/api`

---

## ✅ Verification Steps

After setup, verify everything works:

1. **Backend Health Check:**
   ```
   http://localhost:5000/health
   ```
   Should return: `{"success": true, "message": "Smart Dine API is running"}`

2. **Frontend Loads:**
   ```
   http://localhost:5174
   ```
   Should show the homepage

3. **Login Works:**
   - Navigate to login page
   - Use: `admin@smartdine.com` / `password123`
   - Should redirect to admin dashboard

4. **Restaurants Load:**
   - Click "Restaurants" in navigation
   - Should see list of restaurants

5. **Booking Works:**
   - Select a restaurant
   - Choose date, time, and party size
   - Create booking
   - Should see success message

---

## 🎯 Next Steps

Once everything is working:

1. **Change default passwords** in the database
2. **Update JWT_SECRET** to a strong random key
3. **Explore the admin dashboard** to manage restaurants and bookings
4. **Create test bookings** as a customer
5. **Review the code** to understand the architecture

---

## 📚 Additional Resources

- **Full Documentation:** See `README.md`
- **API Endpoints:** Listed in `README.md` under "API Endpoints"
- **Database Schema:** See `server/database/schema.sql`
- **Seed Data:** See `server/database/seed.sql`

---

## 💡 Development Tips

### Auto-reload Servers

Both servers use auto-reload:
- **Backend:** Uses `nodemon` - auto-restarts on code changes
- **Frontend:** Uses Vite HMR - instant updates without refresh

### Database Changes

After modifying database schema:
```bash
mysql -u root -p smart_dine_db < server/database/schema.sql
```

### Reset Database

To start fresh:
```sql
DROP DATABASE smart_dine_db;
CREATE DATABASE smart_dine_db;
USE smart_dine_db;
SOURCE server/database/schema.sql;
SOURCE server/database/seed.sql;
```

### View Logs

- **Server logs:** Check the terminal running the server
- **Client logs:** Check browser console (F12)
- **Database logs:** Check MySQL logs or use MySQL Workbench

---

## 🆘 Still Having Issues?

1. Make sure MySQL is running
2. Verify Node.js version (v18+)
3. Check that ports 5000 and 5174 are not in use
4. Try restarting both servers
5. Check the main `README.md` for detailed troubleshooting

**Happy Coding! 🚀**

