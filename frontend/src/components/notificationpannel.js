import React from "react";
import { Box, Typography, Paper, Divider, List, ListItem, ListItemText } from "@mui/material";

const notifications = [
  { id: 1, title: "Project Deadline", message: "TaskPro project deadline is in 1 hour.", time: "10:30 AM" },
  { id: 2, title: "Leave Approval", message: "Your leave request has been approved.", time: "Yesterday" },
  { id: 3, title: "New Message", message: "You have a new message from HR.", time: "2 days ago" },
];

const NotificationPanel = () => {
  return (
    <Paper sx={{ p: 2, maxWidth: 400, minHeight: 500 }}>
      <Typography variant="h6" mb={2}>Notifications</Typography>
      <Divider />
      <List>
        {notifications.map((n) => (
          <ListItem key={n.id} sx={{ flexDirection: "column", alignItems: "flex-start", py: 1 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
              <Typography variant="subtitle1" fontWeight="bold">{n.title}</Typography>
              <Typography variant="caption" color="textSecondary">{n.time}</Typography>
            </Box>
            <ListItemText primary={n.message} />
            <Divider sx={{ my: 1 }} />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default NotificationPanel;
