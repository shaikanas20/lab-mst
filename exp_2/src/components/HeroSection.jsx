import { Container, Button } from "react-bootstrap";

function HeroSection() {
  return (
    <div className="hero-section">
      <Container className="text-center text-white">
        <h1>Annual TechFest 2026</h1>
        <p>Innovate • Inspire • Integrate</p>
        <Button variant="light">Register Now</Button>
      </Container>
    </div>
  );
}

export default HeroSection;
