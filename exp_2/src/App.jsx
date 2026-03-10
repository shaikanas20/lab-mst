import NavbarComponent from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";

function App() {
  return (
    <div className="app-container">
      <NavbarComponent />
      <main className="content">
        <Home />
      </main>
      <Footer />
    </div>
  );
}

export default App;
