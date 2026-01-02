const express = require("express");
const app = express();

app.use((req, res, next) => {
    console.log("1️⃣ Middleware A");
    next();
});

app.use((req, res, next) => {
    console.log("2️⃣ Middleware B");
    next();
});

app.get("/", (req, res) => {
    console.log("3️⃣ Route Handler");
    res.send("Done");
});

app.listen(3000, () => {
    console.log("🚀 Server started");
});
