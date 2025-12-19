const express = require("express");
const cors = require("cors");

const roomRoutes = require("./routes/roomRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Meeting Room Booking API running");
});

app.use("/rooms", roomRoutes);
app.use("/bookings", bookingRoutes);

module.exports = app;
