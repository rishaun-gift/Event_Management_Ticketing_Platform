const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");
const { rankAndExplain } = require("./ai/recommendation");
const { optimizePrice } = require("./ai/pricing");
const { v4: uuidv4 } = require("uuid");
const QRCode = require("qrcode");

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

/**
 * USER – Explore events with AI ranking
 */
app.get("/events", async (req, res) => {
  try {
    const tags = req.query.tags?.split(",") || [];

    const events = await prisma.event.findMany({
      include: {
        tags: { include: { tag: true } },
        registrations: true
      }
    });

    const ranked = rankAndExplain(events, tags).map(e => ({
      id: e.id,
      title: e.title,
      price: optimizePrice(e),
      reason: e.reason
    }));

    res.json(ranked);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch events" });
  }
});

/**
 * USER – Register for event (UNIQUE ticket + QR)
 */
app.post("/events/:id/register", async (req, res) => {
  try {
    const eventId = Number(req.params.id);
    const ticketId = uuidv4(); // UNIQUE TICKET

    const registration = await prisma.registration.create({
      data: {
        eventId,
        ticketId
      }
    });

    // Encode ticket into QR
    const qrPayload = JSON.stringify({
      ticketId,
      eventId
    });

    const qrImage = await QRCode.toDataURL(qrPayload);

    res.json({
      message: "Registered successfully",
      ticketId,
      qrImage
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Registration failed" });
  }
});

/**
 * ORGANIZER – Get events
 */
app.get("/organizer/events", async (_req, res) => {
  try {
    const events = await prisma.event.findMany({
      orderBy: { id: "desc" }
    });
    res.json(events);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch events" });
  }
});

/**
 * ORGANIZER – Create event
 */
app.post("/organizer/events", async (req, res) => {
  try {
    const { title, date, location, basePrice, tags } = req.body;

    if (!title || !date || !location || !basePrice || !tags?.length) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const event = await prisma.event.create({
      data: {
        title,
        date: new Date(date),
        location,
        basePrice,
        tags: {
          create: tags.map(name => ({
            tag: {
              connectOrCreate: {
                where: { name },
                create: { name }
              }
            }
          }))
        }
      }
    });

    res.status(201).json(event);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error creating event" });
  }
});

/**
 * ORGANIZER – AI price insight
 */
app.get("/organizer/events/:id/ai", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const event = await prisma.event.findUnique({
      where: { id },
      include: { registrations: true }
    });

    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }

    const suggested = optimizePrice(event);

    res.json({
      basePrice: event.basePrice,
      suggestedPrice: suggested,
      registrations: event.registrations.length,
      insight:
        suggested > event.basePrice
          ? "High demand detected. Consider increasing ticket price."
          : "Low demand detected. Consider early-bird offers."
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI insight failed" });
  }
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
