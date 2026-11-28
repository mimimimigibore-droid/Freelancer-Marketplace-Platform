# XAMPP Database Setup Guide

## Prerequisites
- XAMPP installed (https://www.apachefriends.org)
- PHP 7.4+ and MySQL/MariaDB

## Step 1: Move Project to XAMPP

1. Copy the entire `Freelancer Marketplace` folder to:
   ```
   C:\xampp\htdocs\Freelancer Marketplace\
   ```

## Step 2: Start XAMPP Services

1. Open XAMPP Control Panel
2. Start **Apache** server
3. Start **MySQL** database

## Step 3: Create Database

### Method A: Using phpMyAdmin (Recommended)

1. Open browser and go to: `http://localhost/phpmyadmin`
2. Click **New** to create a database
3. Name it: `freelancehub`
4. Click **Create**
5. Select the `freelancehub` database
6. Click **Import** tab
7. Choose file: `database.sql` from the project folder
8. Click **Go** to import

### Method B: Using Command Line

1. Open XAMPP Shell or Command Prompt
2. Navigate to MySQL bin:
   ```bash
   cd C:\xampp\mysql\bin
   ```
3. Login to MySQL:
   ```bash
   mysql -u root -p
   ```
   (Press Enter if no password set)
4. Create database and import:
   ```sql
   CREATE DATABASE freelancehub;
   USE freelancehub;
   SOURCE C:/xampp/htdocs/Freelancer Marketplace/database.sql;
   ```

## Step 4: Configure Database Connection

Edit `config.php` if needed (default XAMPP settings):

```php
define('DB_HOST', 'localhost');
define('DB_USERNAME', 'root');      // XAMPP default
define('DB_PASSWORD', '');          // XAMPP default (empty)
define('DB_NAME', 'freelancehub');
```

If you set a MySQL password in XAMPP, update `DB_PASSWORD`.

## Step 5: Enable Required Extensions

1. Open `C:\xampp\php\php.ini`
2. Find and uncomment (remove `;`):
   ```ini
   extension=pdo_mysql
   extension=mysqli
   ```
3. Save and restart Apache from XAMPP Control Panel

## Step 6: Test the Application

1. Open browser: `http://localhost/Freelancer%20Marketplace/`
2. The site should load with data from the database

## API Endpoints Available

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/jobs.php` | GET | List/search jobs |
| `/api/jobs.php` | POST | Create new job |
| `/api/freelancers.php` | GET | List freelancers |
| `/api/login.php` | POST | User login |
| `/api/register.php` | POST | User registration |

## Testing the API

Use browser or Postman to test:

**Get Jobs:**
```
GET http://localhost/Freelancer%20Marketplace/api/jobs.php
```

**Search Jobs:**
```
GET http://localhost/Freelancer%20Marketplace/api/jobs.php?search=developer&location=ethiopia
```

**Login:**
```
POST http://localhost/Freelancer%20Marketplace/api/login.php
Content-Type: application/json

{
  "email": "dawit@example.com",
  "password": "password"
}
```

## Troubleshooting

### "Database connection failed"
- Check if MySQL is running in XAMPP Control Panel
- Verify database name in config.php matches created database

### "404 Not Found" for API calls
- Ensure `.htaccess` file exists in project root
- Enable `mod_rewrite` in Apache:
  1. Open `httpd.conf` in XAMPP
  2. Find: `#LoadModule rewrite_module modules/mod_rewrite.so`
  3. Uncomment (remove `#`)
  4. Restart Apache

### "Access denied" errors
- Check phpMyAdmin user permissions
- Ensure config.php credentials match your MySQL setup

### CORS errors
- `.htaccess` already includes CORS headers
- If issues persist, check browser console for specific errors

## Database Schema

The database includes these tables:
- **users** - Clients and freelancers
- **jobs** - Job listings
- **skills** - Available skills
- **user_skills** - Freelancer skills linking
- **job_skills** - Job requirements linking
- **proposals** - Job applications

## Default Test Data

After import, these accounts are available:

**Ethiopian Freelancers:**
- Email: `dawit@example.com`, Password: `password`
- Email: `hiwot@example.com`, Password: `password`
- Email: `yonas@example.com`, Password: `password`
- Email: `selamawit@example.com`, Password: `password`

**Client:**
- Email: `abebe@addistech.com`, Password: `password`

## Security Note

For production deployment:
1. Change default passwords
2. Use HTTPS
3. Implement JWT properly
4. Add input validation and sanitization
5. Use environment variables for database credentials

---

Need help? Check XAMPP logs at `C:\xampp\apache\logs\` and `C:\xampp\mysql\data\mysql_error.log`
