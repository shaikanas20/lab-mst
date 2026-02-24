import { useState, useEffect } from "react";

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Set event date to a future date
    const eventDate = new Date("2026-03-15T09:00:00");

    const timer = setInterval(() => {
      const now = new Date();
      const difference = eventDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / (1000 * 60)) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="container my-5 text-center">
      <h2>Event Starts In</h2>
      <div className="d-flex justify-content-center gap-3 flex-wrap">
        <div className="p-3 bg-light rounded">
          <h3>{timeLeft.days}</h3>
          <p>Days</p>
        </div>
        <div className="p-3 bg-light rounded">
          <h3>{timeLeft.hours}</h3>
          <p>Hours</p>
        </div>
        <div className="p-3 bg-light rounded">
          <h3>{timeLeft.minutes}</h3>
          <p>Minutes</p>
        </div>
        <div className="p-3 bg-light rounded">
          <h3>{timeLeft.seconds}</h3>
          <p>Seconds</p>
        </div>
      </div>
    </div>
  );
}

export default CountdownTimer;
