function EventHighlights() {
  const highlights = [
    {
      title: "Hackathon",
      description: "24-hour coding challenge with amazing prizes",
      icon: "💻"
    },
    {
      title: "Tech Talks",
      description: "Learn from industry experts and thought leaders",
      icon: "🎤"
    },
    {
      title: "Workshops",
      description: "Hands-on sessions on latest technologies",
      icon: "🛠️"
    },
    {
      title: "Networking",
      description: "Connect with peers and professionals",
      icon: "🤝"
    }
  ];

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Event Highlights</h2>
      <div className="row">
        {highlights.map((item, index) => (
          <div key={index} className="col-md-3 col-sm-6 mb-3">
            <div className="card h-100 text-center">
              <div className="card-body">
                <div style={{ fontSize: "3rem" }}>{item.icon}</div>
                <h5 className="card-title mt-3">{item.title}</h5>
                <p className="card-text">{item.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EventHighlights;
