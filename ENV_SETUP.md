# Environment Variables Setup

This file contains the exact content you need for your `.env` files.

## Server Environment Variables

**File:** `server/.env`

Copy this content and create the file `server/.env`:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=smart_dine_db
DB_PORT=3306

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=24h

# CORS Configuration
CLIENT_URL=http://localhost:5174
```

### ⚠️ Important: Update These Values

1. **DB_PASSWORD** - Replace with your MySQL root password
   - If you set a password during MySQL installation, use that
   - If no password was set, leave it empty

2. **JWT_SECRET** - Change to a strong random string
   - This is used to sign authentication tokens
   - Must be kept secret in production
   - Example: `my_super_secret_key_12345_change_this`

---

## Client Environment Variables

**File:** `client/.env`

Copy this content and create the file `client/.env`:

```env
# API Configuration
VITE_API_URL=http://localhost:5000/api
```

### Notes:
- This tells the frontend where to find the backend API
- If you change the server port, update this URL accordingly

---

## Creating the Files

### Windows (PowerShell)

```powershell
# Server .env
cd server
New-Item -Path .env -ItemType File
notepad .env
# Paste the server env content, save and close

# Client .env
cd ../client
New-Item -Path .env -ItemType File
notepad .env
# Paste the client env content, save and close
```

### Windows (Command Prompt)

```cmd
# Server .env
cd server
type nul > .env
notepad .env
# Paste the server env content, save and close

# Client .env
cd ..\client
type nul > .env
notepad .env
# Paste the client env content, save and close
```

### Mac/Linux

```bash
# Server .env
cd server
nano .env
# Paste the server env content, save with Ctrl+X, then Y

# Client .env
cd ../client
nano .env
# Paste the client env content, save with Ctrl+X, then Y
```

### Using VS Code

1. Open the project in VS Code
2. Right-click on `server` folder → New File → name it `.env`
3. Copy and paste the server env content
4. Right-click on `client` folder → New File → name it `.env`
5. Copy and paste the client env content
6. Save both files

---

## Verification

After creating the files, verify they exist:

```powershell
# PowerShell
Test-Path server/.env
Test-Path client/.env
# Both should return: True
```

```bash
# Mac/Linux
ls -la server/.env
ls -la client/.env
# Both should show the files
```

---

## Common MySQL Passwords

If you forgot your MySQL password, here are common scenarios:

### XAMPP Users
- Default password is usually empty
- Set `DB_PASSWORD=`

### MySQL Installer (Windows)
- You set this during installation
- Use whatever password you chose

### Homebrew (Mac)
- Default is usually no password
- Set `DB_PASSWORD=`

### To Reset MySQL Password

**Windows:**
```bash
mysql -u root
ALTER USER 'root'@'localhost' IDENTIFIED BY 'newpassword';
```

**Mac/Linux:**
```bash
sudo mysql -u root
ALTER USER 'root'@'localhost' IDENTIFIED BY 'newpassword';
```

---

## Example Configurations

### Development (Local Machine)
```env
# server/.env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=mypassword123
DB_NAME=smart_dine_db
DB_PORT=3306
JWT_SECRET=dev_secret_key_change_in_production
JWT_EXPIRE=24h
CLIENT_URL=http://localhost:5174
```

### Production (Deploy)
```env
# server/.env
PORT=5000
NODE_ENV=production
DB_HOST=your-database-host.com
DB_USER=your_db_user
DB_PASSWORD=your_secure_db_password
DB_NAME=smart_dine_db
DB_PORT=3306
JWT_SECRET=super_secure_random_string_min_32_chars
JWT_EXPIRE=24h
CLIENT_URL=https://yourdomain.com
```

---

## Security Notes

⚠️ **NEVER commit `.env` files to Git!**

The `.gitignore` files are already configured to exclude `.env` files.

✅ **What's safe to share:**
- `.env.example` files (without actual passwords)
- This documentation

❌ **What to NEVER share:**
- `.env` files with real passwords
- JWT_SECRET values
- Database credentials

---

## Need Help?

If you're still having trouble:

1. Make sure the files are named exactly `.env` (with the dot)
2. Check that they're in the correct directories
3. Verify no extra spaces or characters
4. Make sure to restart servers after creating/modifying `.env` files
5. Check the main `README.md` for more troubleshooting

---

**Ready to continue?** Head back to the main `README.md` for the next steps!

