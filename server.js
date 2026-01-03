const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Data file
const DATA_FILE = path.join(__dirname, "../data.json");

// READ all entries
app.get("/api/entries", (req, res) => {
  fs.readFile(DATA_FILE, "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({ error: "Failed to read data" });
    }
    res.json(JSON.parse(data || "[]"));
  });
});

// ADD new entry
app.post("/api/entries", (req, res) => {
  const newEntry = req.body;

  fs.readFile(DATA_FILE, "utf8", (err, data) => {
    const entries = data ? JSON.parse(data) : [];

    entries.unshift({
      ...newEntry,
      id: Date.now(),
      updatedAt: new Date().toLocaleString()
    });

    fs.writeFile(DATA_FILE, JSON.stringify(entries, null, 2), err => {
      if (err) {
        return res.status(500).json({ error: "Failed to save data" });
      }
      res.json({ success: true });
    });
  });
});

// IMPORTANT FOR RENDER
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("✅ Server running on port", PORT);
});
