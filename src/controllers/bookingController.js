const Booking = require("../models/Booking");
const MeetingRoom = require("../models/MeetingRoom");

// Create a booking with conflict detection
exports.createBooking = async (req, res) => {
  try {
    const { roomId, startTime, endTime, bookedBy } = req.body;

    if (!roomId || !startTime || !endTime || !bookedBy) {
      return res.status(400).json({
        message: "roomId, startTime, endTime, and bookedBy are required",
      });
    }

    // Check if room exists
    const room = await MeetingRoom.findById(roomId);
    if (!room) {
      return res.status(404).json({ message: "Meeting room not found" });
    }

    // Conflict check
    const conflict = await Booking.findOne({
      room: roomId,
      startTime: { $lt: new Date(endTime) },
      endTime: { $gt: new Date(startTime) },
    });

    if (conflict) {
      return res.status(409).json({
        message: "Room is already booked for this time slot",
      });
    }

    const booking = await Booking.create({
      room: roomId,
      startTime,
      endTime,
      bookedBy,
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create booking",
      error: error.message,
    });
  }
};

// Get all bookings
exports.getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("room")
      .sort({ startTime: 1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch bookings",
      error: error.message,
    });
  }
};
