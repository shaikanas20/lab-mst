import { useNavigate } from "react-router-dom";

function RSVP() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/thank-you");
  };

  return (
    <div className="container my-5">
      <h2 className="text-center">RSVP Form</h2>
      <form onSubmit={handleSubmit} className="col-md-6 mx-auto">
        <input className="form-control mb-3" placeholder="Name" required />
         <input className="form-control mb-3" placeholder="UID" required />
        <input className="form-control mb-3" placeholder="Email" required />
        <input className="form-control mb-3" placeholder="Department" required />
         <input className="form-control mb-3" placeholder="Contact" required />
        <button className="btn btn-success w-100">Submit</button>
      </form>
    </div>
  );
}

export default RSVP;
