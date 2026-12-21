require("dotenv").config();

const cors = require("cors");
const express = require("express");
const eventRoutes = require("./routes/eventRoutes");
const registrationRoutes = require("./routes/registrationRoutes");
const connectDB = require("./db");
const userRoutes = require("./routes/userRoutes");
const clubRoutes = require("./routes/clubRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/clubs", clubRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/registrations", registrationRoutes);

const PORT = process.env.PORT || 5000;

connectDB();

app.get("/api/health", (req, res) => {
  res.json({ message: "CampusPulse API is running" });
});

app.listen(PORT, () => {
  console.log(`CampusPulse server running on http://localhost:${PORT}`);
});
