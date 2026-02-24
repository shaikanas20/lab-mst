import { NavLink } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

function Navbar() {
  const { state, dispatch } = useAppContext();

  const toggleTheme = () => {
    dispatch({ type: 'SET_THEME', payload: state.theme === 'light' ? 'dark' : 'light' });
  };

  return (
    <nav className={`navbar navbar-expand-lg navbar-${state.theme} bg-${state.theme === 'light' ? 'light' : 'dark'} px-3`}>
      <NavLink className="navbar-brand" to="/">
        Tech Fest @2026
      </NavLink>

      <button
        className="navbar-toggler"
        data-bs-toggle="collapse"
        data-bs-target="#nav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="nav">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <NavLink className="nav-link" to="/">Home</NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/rsvp">RSVP</NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/contact">Contact</NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/analytics">Analytics</NavLink>
          </li>
          <li className="nav-item">
            <button 
              className={`btn btn-sm ms-2 ${state.theme === 'light' ? 'btn-dark' : 'btn-light'}`}
              onClick={toggleTheme}
            >
              {state.theme === 'light' ? '🌙' : '☀️'}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
