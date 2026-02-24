# Tech Fest 2026 - Experiment 4

# Overview
This is Experiment 4 of the React learning series. This project enhances the Experiment 3 multi-page React application by implementing:
- useContext - Global state management for theme and RSVP data
- useReducer - Structured state updates for RSVP management
- useMemo - Performance optimization for computed analytics

# Features
# React Router (From Exp 3)
- Multi-page navigation with 5 pages:
  - Home (/)
  - RSVP (/rsvp)
  - Contact (/contact)
  - Thank You (/thank-you)
  - Analytics (/analytics) - NEW in Exp 4

# useContext Implementation
- Global context provider (AppProvider) wrapping the app in main.jsx
- Theme management: light/dark mode toggle
- User profile: mock admin user stored globally
- RSVP data: centralized storage accessible throughout the app
- Custom hook: useAppContext() for easy access to context values

# useReducer Implementation
Actions implemented:
- SET_THEME - Switch between light and dark theme
- ADD_RSVP - Add a new RSVP registration
- REMOVE_RSVP - Delete an RSVP by ID
- UPDATE_RSVP - Update existing RSVP details
- CLEAR_RSVP - Remove all RSVP registrations

# useMemo Implementation
Used in Analytics page for:
- Total registrations count calculation
- Department-wise registration counts
- Filtered search results optimization
- Chart data percentage calculations

# New Page: Analytics Dashboard
The Analytics page (/analytics) demonstrates all three hooks:
- Theme toggle from useContext
- RSVP management via useReducer actions
- Computed analytics using useMemo for performance

Features:
- Statistics cards (Total, Departments, Filtered)
- Department distribution chart
- Search by name, UID, or department
- Filter by department
- Table/Card view toggle
- Delete individual RSVPs
- Clear all RSVPs

# Getting Started

# Installation

bash
cd exp_4
npm install

## Running the Project

bash
npm run dev


# Building for Production

bash
npm run build


# Preview Production Build
bash
npm run preview


# Project Structure
```
exp_4/
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── vite.config.js
├── public/
│   └── vite.svg
├── screenshots/
│   └── README.md
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── components/
    │   ├── CountdownTimer.jsx
    │   ├── EventHighlights.jsx
    │   ├── EventSchedule.jsx
    │   ├── FAQ.jsx
    │   ├── Footer.jsx
    │   ├── HeroSection.jsx
    │   ├── Navbar.jsx
    │   ├── Speakers.jsx
    │   └── Sponsors.jsx
    ├── context/
    │   └── AppContext.jsx
    └── pages/
        ├── Analytics.jsx
        ├── Contact.jsx
        ├── Home.jsx
        ├── RSVP.jsx
        └── ThankYou.jsx


# Code Examples

# useContext Usage
javascript
import { useAppContext } from "./context/AppContext";

function Navbar() {
  const { state, dispatch } = useAppContext();
  // state.theme, state.user, state.rsvps are accessible
}


# useReducer Usage
javascript
const { dispatch } = useAppContext();
dispatch({ type: 'ADD_RSVP', payload: newRsvp });
dispatch({ type: 'REMOVE_RSVP', payload: id });
dispatch({ type: 'SET_THEME', payload: 'dark' });


# useMemo Usage

javascript
const analyticsData = useMemo(() => {
  // Complex calculations
  return { totalRegistrations, departmentCounts, filteredData };
}, [state.rsvps, search, filter]);


# Technologies Used
- React 19.2.0
- React Router DOM 7.13.0
- Bootstrap 5.3.8
- React Bootstrap 2.10.10
- Vite 7.2.5

# Credits
- Experiment 3 base project
- Enhanced with React Hooks (useContext, useReducer, useMemo)

# Author
Tech Fest 2026 - React Learning Series
