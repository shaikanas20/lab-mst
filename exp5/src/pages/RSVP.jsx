import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addRsvp } from "../redux/slices/rsvpSlice";
import { useAppContext } from "../context/AppContext";

function RSVP() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { theme } = useAppContext();
  const isDark = theme === 'dark';

  const [formData, setFormData] = useState({
    name: "",
    uid: "",
    email: "",
    department: "",
    contact: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Dispatch Redux action to add RSVP
    dispatch(addRsvp({
      id: Date.now(),
      ...formData,
      attending: true
    }));
    navigate("/thank-you");
  };

  return (
    <div className="container my-5">
      <h2 className={`text-center mb-4 ${isDark ? 'text-light' : ''}`}>📝 RSVP Form</h2>
      <div className="row">
        <div className="col-md-6 mx-auto">
          <div className={`card shadow ${isDark ? 'bg-dark text-light' : ''}`}>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    className={`form-control ${isDark ? 'bg-dark text-light border-secondary' : ''}`}
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">UID</label>
                  <input
                    className={`form-control ${isDark ? 'bg-dark text-light border-secondary' : ''}`}
                    name="uid"
                    placeholder="Enter your UID"
                    value={formData.uid}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    className={`form-control ${isDark ? 'bg-dark text-light border-secondary' : ''}`}
                    name="email"
                    placeholder="Enter your email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Department</label>
                  <select
                    className={`form-select ${isDark ? 'bg-dark text-light border-secondary' : ''}`}
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Department</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Information Technology">Information Technology</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Mechanical">Mechanical</option>
                    <option value="Civil">Civil</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Contact</label>
                  <input
                    className={`form-control ${isDark ? 'bg-dark text-light border-secondary' : ''}`}
                    name="contact"
                    placeholder="Enter contact number"
                    value={formData.contact}
                    onChange={handleChange}
                    required
                  />
                </div>
                <button className="btn btn-success w-100 fw-bold">
                  ✅ Submit RSVP
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RSVP;
