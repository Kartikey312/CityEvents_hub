import axios from "axios";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/events", {
      withCredentials: true
    })
    .then(res => {
      setEvents(res.data);
    })
    .catch(err => {
      console.error("Events fetch error:", err);
    });
  }, []);

  return (
    <div style={{ padding: "40px", color: "white" }}>
      <h1>Events</h1>

      {events.length === 0 && <p>No events found</p>}

      {events.map(e => (
        <div key={e._id} style={{ marginBottom: "20px" }}>
          <h3>{e.title}</h3>
          <a href={e.sourceUrl} target="_blank" rel="noreferrer">
            GET TICKETS
          </a>
        </div>
      ))}
    </div>
  );
}
