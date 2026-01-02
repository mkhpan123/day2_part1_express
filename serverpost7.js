const express = require("express");
const app = express();

/* ---------------- MIDDLEWARE ---------------- */
// 🔴 VERY IMPORTANT — parses JSON body
app.use(express.json());

/* ---------------- IN-MEMORY DATA ---------------- */
const notes = [
  { id: 1, title: "First note", content: "Hello world" },
  { id: 2, title: "Second note", content: "Learning Express" }
];

/* ---------------- ROUTES ---------------- */

// GET all notes
app.get("/notes", (req, res) => {
  res.json(notes);
});

// GET single note
app.get("/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const note = notes.find(n => n.id === id);

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  res.json(note);
});

// POST create note ✅
app.post("/notes", (req, res) => {
  const { title, content } = req.body;

  // validation
  if (!title || !content) {
    return res.status(400).json({
      message: "Title and content required"
    });
  }

  const newNote = {
    id: notes.length + 1,
    title,
    content
  };

  notes.push(newNote);

  res.status(201).json(newNote);
});

/* ---------------- SERVER ---------------- */
app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});
