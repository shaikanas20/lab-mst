import { useEffect, useState } from "react";

function CountdownTimer() {
  const eventDate = new Date("2026-02-10").getTime();
  const [time, setTime] = useState(eventDate - Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(eventDate - Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const days = Math.floor(time / (1000 * 60 * 60 * 24));

  return (
    <h4 className="text-center mt-4">
      Event Starts In: {days} Days
    </h4>
  );
}

export default CountdownTimer;
