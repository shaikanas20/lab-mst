import { Container, Row, Col, Card } from "react-bootstrap";

function EventHighlights() {
  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Event Highlights</h2>
      <Row>
        {["Hackathon", "Workshops", "Tech Talks"].map((event, index) => (
          <Col md={4} key={index}>
            <Card className="shadow-sm">
              <Card.Body>
                <Card.Title>{event}</Card.Title>
                <Card.Text>
                  Engage in hands-on learning and real-world problem solving.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default EventHighlights;
