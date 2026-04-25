# 🕌 Peaceful Society

> *"Indeed, with hardship comes ease." — Quran 94:6*

A modern, responsive web platform for an Islamic community organization dedicated to building a peaceful society through faith, education, charity, and community service.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Pages](#pages)
- [Admin Dashboard](#admin-dashboard)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Scripts](#scripts)
- [Multilingual Support](#multilingual-support)
- [Contact](#contact)

---

## 🌟 Overview

**Peaceful Society** is a full-featured SaaS-style web platform built for an Islamic organization based in Dhaka, Bangladesh. It provides a public-facing website for community engagement and a secure admin dashboard for content management.

The platform supports:
- **Bilingual content** (English 🇬🇧 & Bengali 🇧🇩)
- **Dark / Light theme** toggle
- **Fully responsive** layout across all devices
- **Admin panel** for managing users, programs, notices, gallery, and messages

---

## ✨ Features

### Public Website
- 🏠 **Homepage** — Hero section, featured programs, latest notices, gallery preview, and CTA
- 📅 **Programs** — Islamic education, charity & welfare, dawah, community service listings
- 📢 **Notices** — Community announcements and updates
- 🖼️ **Gallery** — Photo showcase of community events
- ℹ️ **About** — Organization mission, vision, and team
- 📞 **Contact** — Contact form and organization info

### Admin Dashboard
- 📊 **Dashboard** — Overview statistics and activity summary
- 👥 **Users** — User management and roles
- 📋 **Programs** — Create, edit, and delete programs
- 📣 **Notices** — Manage community notices and announcements
- 🖼️ **Gallery** — Upload and manage gallery images
- 💬 **Messages** — View and respond to contact messages
- ⚙️ **Settings** — Site and account configuration

### UI/UX
- ☀️ Dark / Light mode toggle
- 🌐 English / Bengali language switcher
- 📱 Mobile-friendly responsive design
- 🎞️ Smooth animations and scroll effects
- 🔝 Scroll-to-top button
- ⏳ Animated loading screen

---

## 📁 Project Structure

```
peaceful-soceity02/
├── front-end/                 # Public-facing website
├── admin/                     # Admin dashboard
├── back-end/                  # PHP REST API backend
├── database/                  # Database schemas & migrations
├── vite.config.js             # Vite build configuration
├── package.json               # Project dependencies & scripts
├── .gitignore                 # Git ignore rules
└── README.md                  # Project documentation
```

---

## 📚 Study Code
<!-- -- study code -->

This section explains the role of each directory and how they interact to form the "Peaceful Society" platform.

### 📁 Folder & File Breakdown

#### 1. `admin/` (Administrative Dashboard)
*   **Purpose:** A secure management interface for organization leaders.
*   **Primary Users:** Organization Admins.
*   **How it works:** It uses standard HTML/CSS for the UI and communicates with the Backend REST API via JavaScript (`admin/assets/js/admin.js`) to perform CRUD (Create, Read, Update, Delete) operations on users, programs, and notices.

#### 2. `back-end/` (The "Brain" - PHP REST API)
*   **Purpose:** Handles the heavy lifting—database queries, security, authentication, and file uploads.
*   **Primary Users:** Developers (System Logic).
*   **Key Sub-directories:**
    *   `api/`: The functional heart. Files like `register.php` handle new signups, while `auth.php` manages sessions.
    *   `config/`: Contains `db.php`, the single source of truth for connecting to the MySQL database.
    *   `middleware/`: Contains `auth_check.php`, which acts as a "security guard" ensuring only authorized users can access sensitive API routes.
    *   `uploads/`: The physical storage for all images (Gallery, Program banners) uploaded via the system.

#### 3. `front-end/` (The Public Face)
*   **Purpose:** The main website accessible to everyone.
*   **Primary Users:** General Public and Registered Members.
*   **Key Components:**
    *   **The Bridge (`assets/js/api-client.js`):** This is the most important JS file. It centralizes all communication between the browser and the PHP API.
    *   **Feature Modules (`assets/js/modules/`):** Contains specific logic for parts of the UI, such as `team.js` which dynamically renders the organizational team members.
    *   **User Dashboard (`profile.html`):** A private area for members to update their personal information and view their activity.

#### 4. `database/` (Data Blueprint)
*   **Purpose:** Contains `peaceful.sql`, the architectural map of the database.
*   **How it works:** This file is imported into MySQL (via PHPMyAdmin or Laragon) to create the tables necessary for storing users, programs, and messages.

#### 5. Root Configuration
*   `vite.config.js`: Configures the **Vite** development server for fast module reloading and handles the production build process.
*   `package.json`: Defines the project dependencies and command scripts (like `npm run dev`).

### 🔄 Data & Auth Flow (How it works)

#### 🛡️ Login & Signup Flow
1.  **Signup:** When a user fills out `signup.html`, the `api-client.js` sends a POST request to `register.php`. The backend hashes the password, creates a record in the `users` table, and automatically adds the person to the `team` table as a "Community Member".
2.  **Login:** `login.html` uses `api-client.js` to call `auth.php`. If credentials match, a **PHP Session** is started.
3.  **Redirection:** The frontend checks the user's role. `admin` goes to the Admin Panel, while `user` goes to their personal `profile.html`.
4.  **Profile Management:** Once logged in, the `profile.html` fetches the user's specific data via `profile.php`. Any updates made here are saved directly to the database.

#### 🛠️ Admin Content Management
1.  **Protected Routes:** Every time an admin page loads, it checks the session via `auth_check.php`. If no admin session is found, it kicks the user back to the login page.
2.  **Database Sync:** When an admin adds a new Program or Notice, the PHP script saves the text in MySQL and the images in the `back-end/uploads/` folder.
3.  **Real-time Updates:** The public website (`front-end/`) fetches this data immediately using the same API, ensuring the site is always up-to-date.

---

## 📄 Pages

| Page | Path | Description |
|------|------|-------------|
| Home | `/front-end/index.html` | Landing page with hero, programs, notices & gallery |
| Programs | `/front-end/program.html` | Full list of community programs |
| Notices | `/front-end/notice.html` | Community announcements |
| Gallery | `/front-end/gallery.html` | Event photo gallery |
| About | `/front-end/about.html` | Organization story and team |
| Contact | `/front-end/contact.html` | Contact form and info |

---

## 🛠️ Admin Dashboard

| Page | Path | Description |
|------|------|-------------|
| Dashboard | `/admin/dashboard.html` | Statistics overview |
| Users | `/admin/users.html` | Manage registered users |
| Programs | `/admin/programs.html` | Create & manage programs |
| Notices | `/admin/notices.html` | Publish & manage notices |
| Gallery | `/admin/gallery.html` | Upload & manage images |
| Messages | `/admin/messages.html` | View contact messages |
| Settings | `/admin/settings.html` | Configure site settings |

---

## 🧰 Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic page structure |
| **Vanilla CSS** | Custom styling, animations, dark mode |
| **JavaScript (ES Modules)** | Interactivity, theme/language toggle |
| **Vite** | Development server & production build |
| **PHP 8.x** | Core PHP REST API backend |
| **MySQL / PDO** | Database with secure prepared statements |
| **Font Awesome 6** | Icons |
| **Google Fonts** | Typography (Poppins, Cairo, Amiri) |

---

## 🖥️ Backend API & Database

The platform features a custom-built PHP backend that provides a RESTful API for both the public website and the admin dashboard.

### ⚙️ Architecture
- **Language:** Core PHP (no framework)
- **Database:** MySQL using PDO (PHP Data Objects) for security
- **Response Format:** JSON
- **Authentication:** Session-based admin authentication

### 📁 Backend Structure
```
back-end/
├── config/db.php          # Database connection settings
├── api/                   # REST API endpoints (auth, users, programs, etc.)
├── middleware/            # Security guards & JSON helpers
└── uploads/               # Image storage for gallery/programs
```

### 📡 API Endpoints Overview

| Endpoint | Method | Access | Description |
|----------|--------|--------|-------------|
| `/back-end/api/auth.php` | `POST` | Public | Login for users & admins |
| `/back-end/api/register.php` | `POST` | Public | Register new user & join team |
| `/back-end/api/profile.php` | `GET/PUT` | Member | View & update personal profile |
| `/back-end/api/programs.php` | `GET` | Public | Fetch list of programs |
| `/back-end/api/notices.php` | `GET` | Public | Fetch latest notices |
| `/back-end/api/messages.php` | `POST` | Public | Submit contact form |
| `/back-end/api/gallery.php` | `GET` | Public | Fetch gallery images |
| `/back-end/api/team.php` | `GET` | Public | Fetch team members |
| `/back-end/api/*` | `CRUD` | Admin | Protected management routes |

---

## 🛠️ Installation & Setup (Backend)

1. **Database Setup:**
   - Create a database named `peaceful` in your local MySQL server (XAMPP/Laragon).
   - Import the SQL file from `/database/peaceful.sql`.
   - **Default Admin:** `admin@peaceful.org` / `admin123`.

2. **Config Connection:**
   - Update `back-end/config/db.php` if your MySQL credentials differ from the default (`root` / ` `).

3. **File Permissions:**
   - Ensure the `back-end/uploads/` directory is writable by the web server.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone <repository-url>
cd peaceful-soceity02

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The site will be available at: **http://localhost:5173**

- **Public site:** `http://localhost:5173/front-end/index.html`
- **Admin panel:** `http://localhost:5173/admin/dashboard.html`

---

## 📦 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start local development server (port 5173) |
| `npm run build` | Build optimized production bundle to `/dist` |
| `npm run preview` | Preview the production build locally |

---

## 🌐 Multilingual Support

The platform supports **English** and **Bengali** languages via a toggle button in the navigation bar.

Language switching is implemented using `data-en` and `data-bn` HTML attributes on translatable elements:

```html
<span data-en="Home" data-bn="হোম">Home</span>
```

The active language preference is persisted using `localStorage`.

---

## 🎨 Theme Support

A **Dark / Light mode** toggle is available in the navbar. The theme is applied via the `data-theme` attribute on the `<html>` element and persisted in `localStorage`.

```html
<html data-theme="light"> <!-- or "dark" -->
```

---

## 📞 Contact

| Info | Details |
|------|---------|
| 📍 Location | Dhaka, Bangladesh |
| 📱 Phone | +880 1234-567890 |
| 📧 Email | info@peacefulsociety.org |

---

<div align="center">

**Peaceful Society** — *Building a peaceful society through faith, unity, and service to humanity.*

</div>
