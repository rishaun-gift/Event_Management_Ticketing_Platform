"use client";

import { useState } from "react";

const TAGS = [
  "Music",
  "Concerts",
  "Art",
  "Comedy",
  "Gaming",
  "Tech",
  "Sports",
  "Food",
  "Travel",
  "Workshops",
  "Dance",
  "Networking"
];

export default function CreateEvent() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);
  const [status, setStatus] = useState("");

  const toggleTag = (tag) => {
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const submit = async () => {
    setStatus("Creating event...");

    const res = await fetch("http://localhost:5000/organizer/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        date,
        location,
        basePrice: Number(price),
        tags: selectedTags
      })
    });

    if (res.ok) {
      setStatus("Event created successfully 🎉");
      setTitle("");
      setDate("");
      setLocation("");
      setPrice("");
      setSelectedTags([]);
    } else {
      setStatus("Error creating event");
    }
  };

  return (
    <div style={styles.container}>
      <h1>Create Event</h1>

      <div style={styles.card}>
        <label>Event Name</label>
        <input value={title} onChange={e => setTitle(e.target.value)} />

        <label>Date & Time</label>
        <input type="datetime-local" value={date} onChange={e => setDate(e.target.value)} />

        <label>Location</label>
        <input value={location} onChange={e => setLocation(e.target.value)} />

        <label>Base Ticket Price (₹)</label>
        <input type="number" value={price} onChange={e => setPrice(e.target.value)} />

        <label>Tags</label>
        <div style={styles.tags}>
          {TAGS.map(tag => (
            <span
              key={tag}
              onClick={() => toggleTag(tag)}
              style={{
                ...styles.tag,
                background: selectedTags.includes(tag) ? "#000" : "#eee",
                color: selectedTags.includes(tag) ? "#fff" : "#000"
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          onClick={submit}
          disabled={!title || !date || !location || !price || selectedTags.length === 0}
          style={styles.button}
        >
          Create Event
        </button>

        {status && <p>{status}</p>}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto"
  },
  card: {
    background: "#fafafa",
    padding: "24px",
    borderRadius: "8px",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  tags: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px"
  },
  tag: {
    padding: "6px 12px",
    borderRadius: "16px",
    cursor: "pointer",
    fontSize: "14px"
  },
  button: {
    marginTop: "12px",
    padding: "10px",
    fontSize: "16px",
    cursor: "pointer"
  }
};
