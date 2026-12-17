# Crowd Management System

A responsive web-based crowd management dashboard built with React to monitor visitor activity, analyse crowd patterns and view site-wise analytics.

## Live Demo

[View Live Application](https://crowd-management-system-blond.vercel.app/)

## GitHub Repository

[View Source Code](https://github.com/Pravin-R-K/crowd-management-system)

## Features

### Authentication

- User login through the backend API.
- Token-based authentication, with the token kept in session storage.
- Protected dashboard routes.
- Logout functionality.

### Dashboard Overview

- Site selection across multiple locations.
- Date-based analytics filtering.
- Daily footfall for the selected date (today by default).
- Average dwell time.
- Overall occupancy chart.
- Demographics distribution chart.
- Demographics trend chart.

### Crowd Entries

- Visitor entry and exit records.
- Visitor name, sex, entry time, exit time and dwell time.
- Site-wise and date-based filtering.
- Pagination.
- Search by visitor name within the currently loaded page.

> **Note:** The Sex column displays a placeholder (`--`) because the backend Entry-Exit API does not currently provide this information.

### Responsive Design

- Responsive layouts for desktop, tablet and mobile devices.
- Reusable React components.
- Styling with Tailwind CSS.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| HTTP Client | Axios |
| Charts | Recharts |
| Icons | Lucide React |
| API Integration | REST APIs |
| Version Control | Git and GitHub |
| Deployment | Vercel |

## Project Structure

```text
src/
├── assets/
├── features/
│   ├── auth/
│   │   ├── pages/
│   │   └── services/
│   ├── crowd-entries/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── dashboard/
│       ├── components/
│       ├── pages/
│       └── services/
├── layouts/
├── routes/
├── services/
├── utils/
├── App.jsx
├── index.css
└── main.jsx
```

## Installation and Setup

### Prerequisites

- Node.js 20.19 or later in the 20.x line, or 22.12 or later
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Pravin-R-K/crowd-management-system.git
```

### 2. Navigate to the project directory

```bash
cd crowd-management-system
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root directory:

```env
VITE_API_BASE_URL=YOUR_BACKEND_API_BASE_URL
```

Replace the placeholder with the backend API base URL.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build |
| `npm run lint` | Runs ESLint checks |

## API Integration

The application integrates with backend REST APIs for:

- Authentication
- Site management
- Footfall analytics
- Dwell-time analytics
- Occupancy analytics
- Demographics analytics
- Visitor entry and exit records

For analytics requests, the selected date is converted into a UTC timestamp range based on the site's time zone.

## Real-Time Functionality

Real-time occupancy updates and alerts using Socket.IO are planned but not yet implemented. Until then, the Live Occupancy card displays a placeholder.

## Deployment

The frontend is deployed on Vercel. Set `VITE_API_BASE_URL` in the Vercel project settings for production builds.

## Author

**Pravin R K**

Full Stack Developer

GitHub: [Pravin-R-K](https://github.com/Pravin-R-K)