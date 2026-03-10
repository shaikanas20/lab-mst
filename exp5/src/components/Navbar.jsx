import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { useAppContext } from "../context/AppContext";

function Navbar() {
  const { theme, toggleTheme } = useAppContext();
  const rsvpCount = useSelector((state) => state.rsvp.rsvps.length);

  return (
    <nav className={`navbar navbar-expand-lg navbar-${theme} bg-${theme === 'light' ? 'light' : 'dark'} px-3 shadow-sm`}>
      <NavLink className="navbar-brand fw-bold" to="/">
        🚀 Tech Fest @2026
      </NavLink>

      <button
        className="navbar-toggler"
        data-bs-toggle="collapse"
        data-bs-target="#nav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="nav">
        <ul className="navbar-nav ms-auto align-items-center">
          <li className="nav-item">
            <NavLink className="nav-link" to="/">Home</NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/rsvp">
              RSVP
              <span className="badge bg-success ms-1">{rsvpCount}</span>
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/contact">Contact</NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/analytics">Analytics</NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/reports">
              📋 Reports
            </NavLink>
          </li>
          <li className="nav-item">
            <button
              className={`btn btn-sm ms-2 ${theme === 'light' ? 'btn-dark' : 'btn-light'}`}
              onClick={toggleTheme}
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
