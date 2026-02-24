function EventSchedule() {
  const schedule = [
    { time: "09:00 AM", event: "Registration & Breakfast" },
    { time: "10:00 AM", event: "Opening Ceremony" },
    { time: "11:00 AM", event: "Keynote Speech" },
    { time: "12:00 PM", event: "Lunch Break" },
    { time: "01:00 PM", event: "Workshop Session 1" },
    { time: "02:30 PM", event: "Hackathon Begins" },
    { time: "04:00 PM", event: "Tech Talk: AI & ML" },
    { time: "06:00 PM", event: "Networking Session" }
  ];

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Event Schedule</h2>
      <div className="list-group">
        {schedule.map((item, index) => (
          <div key={index} className="list-group-item">
            <div className="d-flex w-100 justify-content-between">
              <h5 className="mb-1">{item.time}</h5>
            </div>
            <p className="mb-1">{item.event}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EventSchedule;
