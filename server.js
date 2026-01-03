const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000; // ✅ IMPORTANT

app.use(cors());
app.use(express.json());

// Serve frontend
app.use(express.static(path.join(__dirname, "../public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

app.get("/staff", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/staff.html"));
});

const DATA_FILE = path.join(__dirname, "../data.json");

app.get("/api/entries", (req, res) => {
  fs.readFile(DATA_FILE, "utf8", (err, data) => {
    if (err) return res.json([]);
    res.json(JSON.parse(data || "[]"));
  });
});

app.post("/api/entries", (req, res) => {
  const newEntry = req.body;

  fs.readFile(DATA_FILE, "utf8", (err, data) => {
    const entries = data ? JSON.parse(data) : [];

    entries.unshift({
      ...newEntry,
      id: Date.now(),
      updatedAt: new Date().toLocaleString()
    });

    fs.writeFile(DATA_FILE, JSON.stringify(entries, null, 2), () => {
      res.json({ success: true });
    });
  });
});

// 🔥 THIS IS app.listen
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
