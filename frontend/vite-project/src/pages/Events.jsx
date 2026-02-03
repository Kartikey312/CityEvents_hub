import axios from "axios";
import { useEffect, useState } from "react";

export default function Events() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/events")
      .then(res => setEvents(res.data));
  }, []);

  return (
    <div>
      {events.map(e => (
        <div key={e._id}>
          <h3>{e.title}</h3>
          <a href={e.sourceUrl}>GET TICKETS</a>
        </div>
      ))}
    </div>
  );
}
