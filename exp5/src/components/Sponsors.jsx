function Sponsors() {
  const sponsors = [
    "TechCorp",
    "InnovateTech",
    "Dev Solutions",
    "Cloud Systems",
    "DataTech",
    "AICorp"
  ];

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Our Sponsors</h2>
      <div className="d-flex justify-content-center flex-wrap gap-4">
        {sponsors.map((sponsor, index) => (
          <div
            key={index}
            className="p-3 bg-light rounded text-center"
            style={{ minWidth: "150px" }}
          >
            <h5>{sponsor}</h5>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sponsors;
