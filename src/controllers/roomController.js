const MeetingRoom = require("../models/MeetingRoom");
const Booking = require("../models/Booking");


// Create a new meeting room
const createRoom = async (req, res) => {
  try {
    const { name, capacity, location } = req.body;

    if (!name || !capacity || !location) {
      return res.status(400).json({
        message: "Name, capacity, and location are required",
      });
    }

    const room = await MeetingRoom.create({
      name,
      capacity,
      location,
    });

    res.status(201).json(room);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "Meeting room with this name already exists",
      });
    }

    res.status(500).json({
      message: "Failed to create meeting room",
      error: error.message,
    });
  }
};

// Get all meeting rooms
const getRooms = async (req, res) => {
  try {
    const rooms = await MeetingRoom.find().sort({ createdAt: -1 });
    res.json(rooms);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch meeting rooms",
      error: error.message,
    });
  }
};

const getAvailableRooms = async (req, res) => {
  try {
    const { start, end } = req.query;

    if (!start || !end) {
      return res.status(400).json({
        message: "start and end query parameters are required",
      });
    }

    const conflicts = await Booking.find({
      startTime: { $lt: new Date(end) },
      endTime: { $gt: new Date(start) },
    }).select("room");

    const bookedRoomIds = conflicts.map((b) => b.room);

    const availableRooms = await MeetingRoom.find({
      _id: { $nin: bookedRoomIds },
    });

    res.json(availableRooms);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch available rooms",
      error: error.message,
    });
  }
};


module.exports = {
  createRoom,
  getRooms,
  getAvailableRooms,
};
