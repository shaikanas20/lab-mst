Tech Fest 2026 — Experiment 5

Overview

This project is an extension of Experiment 4, enhancing the Tech Fest 2026 event website with:

-   Redux Toolkit   for scalable state management (replaces `useReducer`)
-   useContext   for global app concerns (theme & user profile)
-   useMemo   for performance-optimized derived computations
-   New Reports page   demonstrating all three concepts together

What's New in Experiment 5

1. Redux Toolkit (State Management)
- Configured Redux store using `configureStore`
- Created `rsvpSlice` with   5 actions  :
  - `addRsvp` — Register a new attendee
  - `removeRsvp` — Delete an attendee by ID
  - `updateRsvp` — Update attendee details
  - `clearAllRsvps` — Remove all registrations
  - `toggleAttendance` — Toggle attendance status per attendee
- Redux state is used across   3+ components  : Navbar (RSVP count), RSVP page (dispatch), Analytics page (selector), Reports page (selector + dispatch)

 2. useContext (Global State)
- `AppContext` provides   theme   (light/dark) and   user profile   (name, email, role)
- Context is consumed in:
  -   Navbar   — Theme toggle button
  -   Reports   — User info display + theme styling
  -   Analytics   — Theme-aware UI + user badge
  -   RSVP   — Theme-aware form styling
  -   App   — Global dark-theme class

3. useMemo (Performance Optimization)
  Analytics page  : Memoized filtered data, department counts, chart data
  Reports page  : Memoized department summary stats, overall stats, sorted RSVP list
  All computations only recompute when their Redux/state dependencies change

4. New Page: Reports Dashboard
  The   Reports   page (`/reports`) showcases:
  Overall statistics cards (total, attending, not attending, rate, departments)
  Department breakdown table with attendance rates and progress bars
  Sortable RSVP table with attendance toggle switches
  Tech info footer showing which hooks are used

📁 Folder Structure

src/
├── components/
│   ├── Navbar.jsx          # Nav with Redux RSVP count + Context theme toggle
│   ├── Footer.jsx
│   ├── HeroSection.jsx
│   ├── CountdownTimer.jsx
│   ├── EventHighlights.jsx
│   ├── EventSchedule.jsx
│   ├── FAQ.jsx
│   ├── Speakers.jsx
│   └── Sponsors.jsx
├── context/
│   └── AppContext.jsx       # Context for theme + user profile
├── redux/
│   ├── store.js             # Redux store configuration
│   └── slices/
│       └── rsvpSlice.js     # RSVP slice with 5 actions
├── pages/
│   ├── Home.jsx             # Landing page
│   ├── RSVP.jsx             # Registration form (Redux dispatch)
│   ├── Contact.jsx          # Contact form
│   ├── ThankYou.jsx         # Post-registration confirmation
│   ├── Analytics.jsx        # Dashboard with charts (Exp 4 + Redux)
│   └── Reports.jsx          # NEW — Reports dashboard (Exp 5)
├── App.jsx
├── main.jsx
└── index.css

Tech Stack

| Technology       | Purpose                          |
|------------------|----------------------------------|
| React 19         | UI framework                     |
| Vite             | Build tool                       |
| React Router v7  | Client-side routing (6 routes)   |
| Redux Toolkit    | Global state management (RSVPs)  |
| React-Redux      | React bindings for Redux         |
| Bootstrap 5      | CSS framework                    |
| useContext       | Theme & user profile management  |
| useMemo          | Derived data optimization        |

Setup & Run

bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build


