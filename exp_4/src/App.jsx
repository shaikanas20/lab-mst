import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import RSVP from "./pages/RSVP";
import Contact from "./pages/Contact";
import ThankYou from "./pages/ThankYou";
import Analytics from "./pages/Analytics";

function App() {
  return (
    <div className="app-container">
      <Navbar />

      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rsvp" element={<RSVP />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;
