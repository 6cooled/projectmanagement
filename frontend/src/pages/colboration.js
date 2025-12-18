import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Divider,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText
} from "@mui/material";
import CollaborationSidebar from "../components/colborationsidebar";

const Collaboration = () => {
  const [section, setSection] = useState("Team Chat");
  const [messages, setMessages] = useState([
    { name: "Admin", text: "Welcome to the team chat!" },
    { name: "Dev", text: "Let's start today's discussion." }
  ]);
  const [message, setMessage] = useState("");

  const sendMessage = () => {
    if (!message.trim()) return;
    setMessages([...messages, { name: "You", text: message }]);
    setMessage("");
  };

  // ========== UI FOR DIFFERENT SECTIONS ==========
  const renderContent = () => {
    /* ================= CHAT ================= */
    if (
      section === "Team Chat" ||
      section === "Announcements" ||
      section === "Dev Team" ||
      section === "Analytics" ||
      section === "AI Research" ||
      section === "UI/UX" ||
      section === "DevOps"
    ) {
      return (
        <Paper sx={{ p: 3, height: "80vh", display: "flex", flexDirection: "column" }}>
          <Typography fontWeight="bold" mb={2}>
            📢 {section}
          </Typography>

          {/* MESSAGES */}
          <Box sx={{ flex: 1, overflowY: "auto", mb: 2 }}>
            <List>
              {messages.map((msg, index) => (
                <ListItem key={index} alignItems="flex-start">
                  <ListItemAvatar>
                    <Avatar>{msg.name[0]}</Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={msg.name}
                    secondary={msg.text}
                  />
                </ListItem>
              ))}
            </List>
          </Box>

          <Divider sx={{ mb: 2 }} />

          {/* INPUT */}
          <Box sx={{ display: "flex", gap: 2 }}>
            <TextField
              fullWidth
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <Button variant="contained" onClick={sendMessage}>
              Send
            </Button>
          </Box>
        </Paper>
      );
    }

    /* ================= MEETINGS ================= */
    if (section === "Meeting Scheduler") {
      return (
        <Paper sx={{ p: 3 }}>
          <Typography fontWeight="bold" mb={2}>
            📅 Schedule a Meeting
          </Typography>

          <Box sx={{ display: "grid", gap: 2, maxWidth: "420px" }}>
            <TextField label="Meeting Title" />
            <TextField type="date" InputLabelProps={{ shrink: true }} />
            <TextField type="time" InputLabelProps={{ shrink: true }} />
            <TextField label="Participants (emails)" />

            <Button variant="contained" size="large">
              Schedule Meeting
            </Button>
          </Box>
        </Paper>
      );
    }

    /* ================= REMINDERS ================= */
    if (section === "Reminders") {
      return (
        <Paper sx={{ p: 3 }}>
          <Typography fontWeight="bold" mb={2}>
            ⏰ Create Reminder
          </Typography>

          <Box sx={{ display: "grid", gap: 2, maxWidth: "420px" }}>
            <TextField label="Reminder Title" />
            <TextField type="datetime-local" InputLabelProps={{ shrink: true }} />
            <TextField label="Description" multiline rows={3} />

            <Button variant="contained" color="warning" size="large">
              Save Reminder
            </Button>
          </Box>
        </Paper>
      );
    }

    /* ================= FILE SHARING ================= */
    if (section === "File Sharing") {
      return (
        <Paper sx={{ p: 4 }}>
          <Typography fontWeight="bold" mb={2}>
            📁 Upload & Share Files
          </Typography>

          <Button variant="contained" component="label">
            Upload File
            <input hidden type="file" />
          </Button>

          <Typography mt={2} color="gray">
            Uploaded files will appear here…
          </Typography>
        </Paper>
      );
    }

    return null;
  };

  return (
    <Box sx={{ display: "flex", height: "100vh", background: "#f8fafc" }}>
      <CollaborationSidebar onSelect={setSection} />

      <Box sx={{ flex: 1, p: 4, overflow: "auto" }}>
        {renderContent()}
      </Box>
    </Box>
  );
};

export default Collaboration;
