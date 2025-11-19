require('dotenv').config();
const express = require("express");
const cors = require("cors");
const db = require("./app/models");

const app = express();

var corsOptions = {
  origin: "http://localhost:8081"
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Simple route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to bezkoder application (Docker)." });
});

// Routes
const tutorialRoutes = require("./app/routes/tutorial.routes");
app.use("/api/tutorials", tutorialRoutes);

// Sync DB then start server
const PORT = process.env.PORT || 8080;
db.sequelize.sync()
  .then(() => {
    console.log("Synced db.");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}.`);
    });
  })
  .catch((err) => {
    console.error("Failed to sync db: " + err.message);
  });