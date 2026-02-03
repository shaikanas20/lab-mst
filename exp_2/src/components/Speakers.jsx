import { Container, Row, Col, Card } from "react-bootstrap";

function Speakers() {
  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Guest Speakers</h2>
      <Row>
        {["Dr. A Kumar", "Ms. R Sharma"].map((speaker, index) => (
          <Col md={6} key={index}>
            <Card className="shadow-sm">
              <Card.Body>
                <Card.Title>{speaker}</Card.Title>
                <Card.Text>Industry Expert & Innovator</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Speakers;
