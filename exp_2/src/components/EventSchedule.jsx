import { Container, Table } from "react-bootstrap";

function EventSchedule() {
  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Event Schedule</h2>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Time</th>
            <th>Event</th>
            <th>Venue</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>10:00 AM</td>
            <td>Inauguration</td>
            <td>D1 Auditorium</td>
          </tr>
          <tr>
            <td>11:30 AM</td>
            <td>Hackathon</td>
            <td>D3 Block(Groundfloor)</td>
          </tr>
          <tr>
            <td>3:00 PM</td>
            <td>Guest Talk</td>
            <td>D1 Seminar Hall</td>
          </tr>
        </tbody>
      </Table>
    </Container>
  );
}

export default EventSchedule;
