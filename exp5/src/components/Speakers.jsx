function Speakers() {
  const speakers = [
    { name: "Dr. Sarah Johnson", role: "AI Researcher", company: "TechCorp" },
    { name: "Mark Williams", role: "CTO", company: "InnovateTech" },
    { name: "Emily Chen", role: "Product Lead", company: "Google" },
    { name: "James Miller", role: "DevOps Engineer", company: "Amazon" }
  ];

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Our Speakers</h2>
      <div className="row">
        {speakers.map((speaker, index) => (
          <div key={index} className="col-md-3 col-sm-6 mb-3">
            <div className="card h-100">
              <div className="card-body text-center">
                <div
                  className="rounded-circle bg-secondary d-inline-flex align-items-center justify-content-center mb-3"
                  style={{ width: "80px", height: "80px" }}
                >
                  <span style={{ fontSize: "2rem", color: "white" }}>
                    {speaker.name.charAt(0)}
                  </span>
                </div>
                <h5 className="card-title">{speaker.name}</h5>
                <p className="card-text text-muted">{speaker.role}</p>
                <p className="card-text">
                  <small>{speaker.company}</small>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Speakers;
