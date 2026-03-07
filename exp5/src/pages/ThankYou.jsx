import { useAppContext } from "../context/AppContext";

function ThankYou() {
  const { theme } = useAppContext();
  const isDark = theme === 'dark';

  return (
    <div className="container my-5 text-center">
      <h1 className="text-success mb-4">🎉 Thank You!</h1>
      <p className={`lead ${isDark ? 'text-light' : ''}`}>Your RSVP has been submitted successfully.</p>
      <p className={isDark ? 'text-light' : ''}>We look forward to seeing you at Tech Fest 2026!</p>
      <a href="/" className="btn btn-primary mt-3">← Back to Home</a>
    </div>
  );
}

export default ThankYou;
