EXPERIMENT-3

College Event Page UI – React Router Project

    This project is a modern, responsive College Event Web Page UI developed using React, React Router, and Bootstrap.
    It extends Experiment-2 (College Event Page UI) by adding multiple pages and navigation using React Router, including an RSVP (Registration) page.

Objectives
    Understand and implement React Router
    Create multiple pages in a React application
    Extend an existing UI with additional functionality
    Maintain consistent UI/UX design across pages
    Apply component-based architecture in React
    
Technologies Used
    React (Vite)
    React Router DOM
    Bootstrap 5
    HTML5
    CSS3
    JavaScript (ES6)
    
Project Folder Structure
    src/
    │
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── HeroSection.jsx
    │   ├── EventHighlights.jsx
    │   ├── EventSchedule.jsx
    │   ├── Speakers.jsx
    │   ├── CountdownTimer.jsx
    │   ├── FAQ.jsx
    │   ├── Sponsors.jsx
    │
    ├── pages/
    │   ├── Home.jsx
    │   ├── RSVP.jsx
    │   ├── Contact.jsx
    │   ├── ThankYou.jsx
    │
    ├── App.jsx
    ├── main.jsx
    ├── index.css

Pages Description

    Home Page
        Hero section with Register Now button
        Event highlights and schedule
        Guest speakers
        Countdown timer
        FAQs and sponsors section

    RSVP Page
        Registration form for event participants
        Collects user details
        Redirects to Thank You page after submission

    Contact Page
        Event coordinator details
        Phone number and email
        College contact information

    Thank You Page
        Displays registration confirmation message

        Improves user feedback after form submission

    Navigation (React Router)
        Implemented using React Router DOM
        Navigation between pages without page reload
        
Routes used:

    / → Home Page

    /rsvp → Registration Page

    /contact → Contact Page

    /thank-you → Confirmation Page

UI & Design Features
    Clean and modern layout
    Sticky Navbar and Sticky Footer
    Responsive design (mobile & desktop)
    Bootstrap components for consistency
    Hover effects and smooth transitions
    Component reusability

Functionality Highlights
    Single Page Application (SPA)
    Client-side routing
    Form handling using React
    User feedback after registration
    Organized and scalable folder structure
    
How to Run the Project
    Create the project using Vite:
        npm create vite@latest college-event-ui
        cd college-event-ui
        npm install

Install dependencies:

    npm install react-router-dom bootstrap
    Start the development server:

    npm run dev

Open in browser:

    http://localhost:5173
 
Learning Outcomes
    Practical understanding of React Router
    Experience in multi-page React applications
    Improved UI/UX design skills
    Real-world web application structure
    Better understanding of component-based development