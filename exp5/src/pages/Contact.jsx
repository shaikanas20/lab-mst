import { useAppContext } from "../context/AppContext";

function Contact() {
  const { theme } = useAppContext();
  const isDark = theme === 'dark';

  return (
    <div className="container my-5">
      <h2 className={`text-center mb-4 ${isDark ? 'text-light' : ''}`}>📞 Contact Us</h2>
      <div className="row">
        <div className="col-md-6 mx-auto">
          <div className={`card shadow ${isDark ? 'bg-dark text-light' : ''}`}>
            <div className="card-body">
              <form>
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input type="text" className={`form-control ${isDark ? 'bg-dark text-light border-secondary' : ''}`} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input type="email" className={`form-control ${isDark ? 'bg-dark text-light border-secondary' : ''}`} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea className={`form-control ${isDark ? 'bg-dark text-light border-secondary' : ''}`} rows="5" required></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  📨 Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
