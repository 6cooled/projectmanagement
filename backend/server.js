const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const nodemailer = require("nodemailer");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

/* ---------------- ROUTES ---------------- */
app.use("/api/auth", require("./routes/auth"));
app.use("/api/projects", require("./routes/projects"));
app.use("/api/tasks", require("./routes/tasks"));
app.use("/api/analytics", require("./routes/analytics"));
app.use("/api/chatbot", require("./routes/chatbot"));

/* ---------------- DATABASE ---------------- */
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

/* ---------------- SOCKET SETUP ---------------- */
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

const onlineUsers = {}; // email -> socketId

io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);

  socket.on("registerUser", (email) => {
    onlineUsers[email] = socket.id;
  });

  socket.on("disconnect", () => {
    for (let email in onlineUsers) {
      if (onlineUsers[email] === socket.id) {
        delete onlineUsers[email];
      }
    }
  });
});

/* ---------------- EMAIL SETUP ---------------- */
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/* ---------------- DEADLINE CHECKER ---------------- */
const Project = require("./models/Project"); // your existing project model

setInterval(async () => {
  const now = new Date();

  const projects = await Project.find({
    deadline: { $exists: true },
    notified: false,
  });

  projects.forEach(async (p) => {
    const minutesLeft = (p.deadline - now) / (1000 * 60);

    if (minutesLeft > 0 && minutesLeft <= 60) {
      p.notified = true;
      await p.save();

      // 🔔 frontend notification
      const socketId = onlineUsers[p.userEmail];
      if (socketId) {
        io.to(socketId).emit("deadlineNotification", {
          projectName: p.name,
          message: "⏰ Deadline in 1 hour!",
        });
      }

      // 📧 email
      transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: p.userEmail,
        subject: `Deadline Reminder: ${p.name}`,
        text: `Your project "${p.name}" is due in 1 hour.`,
      });
    }
  });
}, 60000);

/* ---------------- START SERVER ---------------- */
server.listen(5000, () => {
  console.log("Server running on port 5000 (with Socket.IO)");
});
