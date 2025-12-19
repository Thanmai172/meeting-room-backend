const express = require("express");
const router = express.Router();

const {
  createRoom,
  getRooms,
  getAvailableRooms,
} = require("../controllers/roomController");

// IMPORTANT: static route first
router.get("/available", getAvailableRooms);

router.post("/", createRoom);
router.get("/", getRooms);

module.exports = router;
