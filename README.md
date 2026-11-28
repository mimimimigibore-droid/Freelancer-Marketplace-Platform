# Freelancer Marketplace

A modern, fully-functional freelancer marketplace website built with HTML, CSS, JavaScript, PHP, and MySQL.

## Features

### For Clients
- **Post Jobs**: Create detailed job listings with budget, skills required, and descriptions
- **Browse Freelancers**: View profiles, ratings, skills, and hourly rates
- **Search & Filter**: Find the right talent by category, location, or keywords
- **Secure Hiring**: Built-in application and messaging system

### For Freelancers
- **Find Jobs**: Browse featured jobs across multiple categories
- **Apply Easily**: One-click job applications
- **Create Profile**: Showcase skills, experience, and portfolio
- **Get Paid**: Secure payment tracking system

## Pages & Sections

1. **Home/Hero**: Introduction with key stats and CTA buttons
2. **Search**: Advanced search with location filters
3. **Categories**: Popular job categories (Web Dev, Design, Writing, Marketing, etc.)
4. **Jobs**: Featured job listings with filtering
5. **Freelancers**: Top freelancer profiles
6. **How It Works**: Step-by-step process guide
7. **Admin Dashboard**: Marketplace metrics, activity, and project moderation

## Technical Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Database Integration**: MySQL backend with PHP REST API
- **Interactive Modals**: Login, Register, Post Job, Job Details
- **Search Functionality**: Real-time job filtering from database
- **Smooth Animations**: Scroll effects and transitions
- **Modern UI/UX**: Clean, professional design with gradient accents

## Database Schema

The application uses MySQL with the following tables:

### Core Tables
- **users** - Freelancers and clients (id, first_name, last_name, email, password, role, country, location, bio, hourly_rate, rating, reviews_count, completed_jobs)
- **jobs** - Job listings (id, client_id, title, category, description, budget_type, budget_range, country, location, proposals_count, status)
- **skills** - Skill categories (id, name)
- **user_skills** - User skill mappings (id, user_id, skill_id)

### Payment & Wallet Tables
- **wallets** - User wallet balances (id, user_id, balance, currency)
- **transactions** - Transaction history (id, wallet_id, type, amount, description, related_job_id, created_at)
- **payments** - Payment records (id, job_id, sender_id, receiver_id, amount, payment_method, status, milestone_name)
- **milestones** - Project milestones (id, job_id, name, description, amount, status)

### Application Tables
- **applications** - Job applications (id, job_id, freelancer_id, cover_letter, proposed_budget, status, created_at)
- **reviews** - User reviews (id, reviewer_id, reviewee_id, job_id, rating, comment, created_at)

## File Structure

```
Freelancer Marketplace/
├── index.html          # Main HTML file
├── styles.css          # All styles and responsive design
├── script.js           # Interactive functionality with API calls
├── config.php          # Database configuration
├── database.sql        # MySQL database schema and sample data
├── .htaccess           # Apache routing configuration
├── SETUP.md            # XAMPP setup instructions
├── README.md           # Documentation
└── api/                # PHP API endpoints
    ├── jobs.php        # Jobs CRUD operations
    ├── freelancers.php # Freelancers listing
    ├── applications.php # Job applications
    ├── payments.php    # Payment processing
    ├── wallet.php      # Wallet management
    ├── login.php       # User authentication
    └── register.php    # User registration
```

## Quick Start (Static Mode)

1. Open `index.html` in any modern web browser
2. Works without server using built-in static data
3. All external dependencies loaded via CDN

## Full Setup with Database (XAMPP)

For complete functionality with database:

1. Install [XAMPP](https://www.apachefriends.org)
2. Copy project to `C:\xampp\htdocs\Freelancer Marketplace\`
3. Start Apache and MySQL in XAMPP Control Panel
4. Import `database.sql` via phpMyAdmin. The script creates the `freelancehub` database.
5. Open: `http://localhost/Freelancer%20Marketplace/`

**Detailed setup instructions:** See `SETUP.md`

## Database Schema

- **users** - Clients and freelancers profiles
- **jobs** - Job listings with categories and budgets
- **skills** - Available skills catalog
- **user_skills** - Many-to-many user skills linking
- **job_skills** - Many-to-many job requirements linking
- **proposals** - Job applications

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/jobs.php` | GET | List/search jobs |
| `/api/jobs.php` | POST | Create new job |
| `/api/freelancers.php` | GET | List freelancers |
| `/api/applications.php` | GET | View job applications |
| `/api/applications.php` | POST | Apply for job |
| `/api/login.php` | POST | User login |
| `/api/register.php` | POST | User registration |
| `/api/payments.php` | GET/POST | Process payments |
| `/api/wallet.php` | GET/POST | Wallet management |

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Ethiopian Content Included

- 3 Ethiopian job listings (fintech, tourism, coffee brand)
- 7 Ethiopian freelancer profiles (Asinakech, Kefta, Abush, Yeshewonde, Desalegn, Tegen, Tesfalegn)
- Ethiopia location filter
- Testimonial from Ethiopian tech founder

## Sample Test Accounts

**Freelancers:**
- **Asinakech Gibore** - `Asinakech@example.com` / `password`
- **Kefta Getacho** - `Kefta@example.com` / `password`
- **Abush Mengestu** - `Abush@example.com` / `password`
- **Yeshewonde Bekele** - `Yeshewonde@example.com` / `password`
- **Desalegn Girma** - `Desalegn@example.com` / `password`
- **Tegen Mekonnen** - `Tegen@example.com` / `password`
- **Tesfalegn Petros** - `Tesfalegn@example.com` / `password`

**Client:**
- **Asinakech Gibore** - `Asinakech@addistech.com` / `password`

## Future Enhancements

- Real-time messaging system
- Payment gateway integration
- User dashboard with analytics
- Email notifications
- Job proposal management

---

Built with  for freelancers and clients worldwide.
