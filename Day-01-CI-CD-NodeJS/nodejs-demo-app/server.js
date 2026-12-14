
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Welcome to Node.js Demo App!");
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        application: "nodejs-demo-app"
    });
});

// Start server only when running this file directly
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;
