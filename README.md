# Meeting Room Booking Service

A RESTful backend service for managing meeting rooms and bookings with conflict detection.

---

## 🚀 Features

- Create and list meeting rooms
- Book meeting rooms with strict time-slot conflict prevention
- Query available rooms for a given time range
- MongoDB persistence using Mongoose
- Clean MVC-style architecture

---

## 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman (for API testing)

---

## 📂 Project Structure

meeting-room-backend/
├── src/
│ ├── config/
│ │ └── db.js
│ ├── models/
│ │ ├── MeetingRoom.js
│ │ └── Booking.js
│ ├── controllers/
│ │ ├── roomController.js
│ │ └── bookingController.js
│ ├── routes/
│ │ ├── roomRoutes.js
│ │ └── bookingRoutes.js
│ └── app.js
├── server.js
├── package.json
└── .env


---

## 🔗 API Endpoints

### Rooms
- `POST /rooms` – Create a room
- `GET /rooms` – List all rooms
- `GET /rooms/available?start=&end=` – List available rooms

### Bookings
- `POST /bookings` – Create a booking
- `GET /bookings` – List all bookings

---

## ⏱ Conflict Detection Logic

A booking is rejected if:


This ensures no overlapping bookings for the same room.

---

## ▶️ Run Locally

```bash
npm install
npm run dev
