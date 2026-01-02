const express = require("express");

const app = express();

// 🔴 THIS LINE IS CRITICAL
app.use(express.json());

// In-memory data
const notes = [];

app.get("/notes", (req, res) => {
    res.json(notes);
});

app.get("/notes/:id", (req, res) => {
    const id = Number(req.params.id);

    const note = notes.find(n => n.id === id);

    if (!note) {
        return res.status(404).json({ message: "Note not found" });
    }

    res.json(note);
});

app.post("/notes", (req, res) => {
    const { title, content } = req.body;

    // validation
    if (!title || !content) {
        return res.status(400).json({
            message: "Title and content are required"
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

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
