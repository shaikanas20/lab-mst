import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

function RSVP() {
  const navigate = useNavigate();
  const { dispatch } = useAppContext();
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
    // Add RSVP to global state
    dispatch({
      type: 'ADD_RSVP',
      payload: {
        id: Date.now(),
        ...formData
      }
    });
    navigate("/thank-you");
  };

  return (
    <div className="container my-5">
      <h2 className="text-center">RSVP Form</h2>
      <form onSubmit={handleSubmit} className="col-md-6 mx-auto">
        <input
          className="form-control mb-3"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          className="form-control mb-3"
          name="uid"
          placeholder="UID"
          value={formData.uid}
          onChange={handleChange}
          required
        />
        <input
          className="form-control mb-3"
          name="email"
          placeholder="Email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <select
          className="form-select mb-3"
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
        <input
          className="form-control mb-3"
          name="contact"
          placeholder="Contact"
          value={formData.contact}
          onChange={handleChange}
          required
        />
        <button className="btn btn-success w-100">Submit</button>
      </form>
    </div>
  );
}

export default RSVP;
