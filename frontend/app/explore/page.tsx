"use client";
import { useState } from "react";

const TAGS = ["Music", "Art", "Gaming", "Travel", "Comedy", "Tech", "Sports", "Food"];

export default function Explore() {
  const [sel, setSel] = useState([]);
  const [events, setEvents] = useState([]);
  const [qrImage, setQrImage] = useState(null);

  const load = async () => {
    const r = await fetch(
      "http://localhost:5000/events?tags=" + sel.join(",")
    );
    setEvents(await r.json());
  };

  return (
    <div style={{ maxWidth: "700px", margin: "40px auto" }}>
      {events.length === 0 && (
        <>
          <h3>Select your interests</h3>
          {TAGS.map(t => (
            <button
              key={t}
              onClick={() =>
                setSel(p =>
                  p.includes(t) ? p.filter(x => x !== t) : [...p, t]
                )
              }
              style={{
                margin: "6px",
                padding: "6px 12px",
                background: sel.includes(t) ? "#000" : "#eee",
                color: sel.includes(t) ? "#fff" : "#000"
              }}
            >
              {t}
            </button>
          ))}
          <br />
          <button disabled={!sel.length} onClick={load}>
            Show Events
          </button>
        </>
      )}

      {events.map(e => (
        <div
          key={e.id}
          style={{ marginTop: "16px", padding: "12px", background: "#f5f5f5" }}
        >
          <h3>{e.title}</h3>
          <p>Price: ₹{e.price}</p>
          <p>{e.reason}</p>

          <button
            onClick={async () => {
              const res = await fetch(
                `http://localhost:5000/events/${e.id}/register`,
                { method: "POST" }
              );
              const data = await res.json();
              setQrImage(data.qrImage);
            }}
          >
            Register
          </button>
        </div>
      ))}

      {qrImage && (
        <div style={{ marginTop: "30px" }}>
          <h3>Your Ticket QR Code</h3>
          <img src={qrImage} alt="Ticket QR" />
        </div>
      )}
    </div>
  );
}
