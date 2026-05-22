# Hospital-System-Frontend

## Overview

This project is a frontend web application for a Hospital Management System. It is built using React with Vite as the build tool and Tailwind CSS for styling. The application provides multiple pages and reusable components to support hospital-related workflows such as viewing doctors, managing appointments, user profiles, and administrative dashboards.

---

## Project Structure

```
web_project/
└── Hospital-System/
    └── frontend/
        ├── public/
        ├── src/
        │   ├── assets/
        │   ├── components/
        │   ├── context/
        │   ├── pages/
        │   ├── App.jsx
        │   ├── main.jsx
        │   └── index.css
        ├── index.html
        ├── package.json
        ├── package-lock.json
        ├── vite.config.js
        ├── tailwind.config.js
        ├── postcss.config.js
        ├── vercel.json
        ├── .eslintrc.cjs
        └── .gitignore
```

---

## Technologies Used

* React (with Vite)
* Tailwind CSS
* Html 
---

## Application Architecture

The project follows a component-based architecture using React. The application is divided into reusable UI components, page-level components, and a global context for state management.

### Entry Point

* `main.jsx` initializes and renders the React application.
* `App.jsx` serves as the root component that manages routing and layout structure.

---

## Source Code Breakdown

### Components (`src/components/`)

This directory contains reusable UI components used across different pages:

* Navbar
* Header
* Footer
* Banner
* RelatedDoctors
* SpecialityMenu
* TopDoctors

---

### Pages (`src/pages/`)

This directory contains the main application views:

* Home
* About
* Contact
* Doctors
* Appointment
* MyAppointments
* MyProfile
* Login
* DoctorLogin
* AdminDashboard
* DoctorDashboard
* AddDoctor
* EditDoctor
* EditPatient

---

### Context (`src/context/`)

* `AppContext.jsx`
  Provides global state management across the application.

---

### Assets (`src/assets/`)

Contains static resources used in the application:

* Images (doctors, patients)
* Icons (menu, dropdown, verification, etc.)
* Specialty illustrations
* Payment-related assets (Stripe, Razorpay)

---

## Package Management

* `package.json`
  Defines project dependencies and scripts.

* `package-lock.json`
  Locks dependency versions for consistency.

---

## Key Characteristics

* Built as a frontend-only application
* Uses modern React practices with component reuse
* Organized into clear modular structure (components, pages, context)
* Includes multiple dashboards and role-based pages
* Uses Tailwind CSS for styling consistency

---

## Notes

* The repository includes a `node_modules` directory containing installed dependencies.
* No backend or server-side code is included in this project.

---
