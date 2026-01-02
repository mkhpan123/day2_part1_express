const express = require("express");

const app = express();

// Health check route
app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
