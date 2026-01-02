const express = require("express");
const app = express();

// In-memory data
const notes = [
  { id: 1, title: "First note", content: "Hello world" },
  { id: 2, title: "Second note", content: "Learning Express" }
];

// GET /notes
app.get("/notes", (req, res) => {
  res.json(notes);
});

// GET /notes/:id
app.get("/notes/:id", (req, res) => {
    //so many parameters in a url. stored as a string
  const id = Number(req.params.id);//extracting the id part from the url parameters
  const note = notes.find(n => n.id === id);

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  res.json(note);
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
