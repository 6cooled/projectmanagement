import React, { useEffect, useState } from "react";
import { Paper, Typography, Divider, Box } from "@mui/material";
import { socket } from "../socket"; // adjust path if needed

const NotificationPanel = () => {
  const [notifications, setNotifications] = useState([]);

  const userEmail = "test@gmail.com"; // SAME email used in backend

  useEffect(() => {
    // 1️⃣ Register user with socket
    socket.emit("registerUser", userEmail);

    // 2️⃣ Listen for notifications
    socket.on("notification", (data) => {
      setNotifications((prev) => [data, ...prev]);
    });

    // 3️⃣ Cleanup
    return () => socket.off("notification");
  }, []);

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6">Notifications</Typography>
      <Divider sx={{ my: 2 }} />

      {notifications.length === 0 && (
        <Typography variant="body2">No notifications</Typography>
      )}

      {notifications.map((n, index) => (
        <Box mb={2} key={index}>
          <Typography fontWeight="bold">🔔 {n.title}</Typography>
          <Typography variant="body2">{n.message}</Typography>
        </Box>
      ))}
    </Paper>
  );
};

export default NotificationPanel;
