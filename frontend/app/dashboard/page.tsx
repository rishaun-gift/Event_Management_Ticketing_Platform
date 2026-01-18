"use client";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/organizer/events")
      .then(res => res.json())
      .then(setEvents);
  }, []);

  return (
    <div style={{ maxWidth: "800px", margin: "40px auto" }}>
      <h1>Organizer Dashboard</h1>

      <a href="/dashboard/create" style={styles.createBtn}>
        + Create New Event
      </a>

      {events.length === 0 && (
        <p>No events yet. Create your first event 🚀</p>
      )}

      {events.map(event => (
        <div key={event.id} style={styles.card}>
          <h3>{event.title}</h3>
          <p>Base Price: ₹{event.basePrice}</p>

          <button
            onClick={async () => {
              const r = await fetch(
                `http://localhost:5000/organizer/events/${event.id}/ai`
              );
              const d = await r.json();
              alert(
                `AI Insight\n\nRegistrations: ${d.registrations}\nSuggested Price: ₹${d.suggestedPrice}\n\n${d.insight}`
              );
            }}
          >
            View AI Price Recommendation
          </button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  createBtn: {
    display: "inline-block",
    marginTop: "12px",
    padding: "10px 16px",
    background: "#000",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "6px"
  },
  card: {
    background: "#f5f5f5",
    padding: "16px",
    borderRadius: "8px",
    marginTop: "16px"
  }
};
