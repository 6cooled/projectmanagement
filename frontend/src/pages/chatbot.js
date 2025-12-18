import React, { useState } from "react";
import Layout from "../components/layout";
import { Box, Typography, TextField, Button, Paper } from "@mui/material";
import API from "../services/api"; // Your axios instance

const ChatBot = () => {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!message.trim()) return;

    // Add user message to chat
    const userMsg = { sender: "user", text: message };
    setChat((prev) => [...prev, userMsg]);
    setMessage("");
    setLoading(true);

    try {
      // Call backend API
      const res = await API.post("/chatbot", { message });
      const botMsg = { sender: "bot", text: res.data.reply };

      setChat((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      setChat((prev) => [
        ...prev,
        { sender: "bot", text: "❌ Error: Unable to get response." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="ChatBot">
      <Paper sx={{ p: 3, height: "80vh", display: "flex", flexDirection: "column" }}>
        <Box sx={{ flex: 1, overflowY: "auto", mb: 2 }}>
          {chat.map((msg, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                justifyContent: msg.sender === "user" ? "flex-end" : "flex-start",
                mb: 1,
              }}
            >
              <Box
                sx={{
                  bgcolor: msg.sender === "user" ? "#1976d2" : "#e0e0e0",
                  color: msg.sender === "user" ? "white" : "black",
                  p: 1.5,
                  borderRadius: 2,
                  maxWidth: "70%",
                }}
              >
                {msg.text}
              </Box>
            </Box>
          ))}
          {loading && (
            <Typography variant="body2" color="text.secondary">
              🤖 Typing...
            </Typography>
          )}
        </Box>

        <Box sx={{ display: "flex", gap: 2 }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <Button variant="contained" onClick={handleSend}>
            Send
          </Button>
        </Box>
      </Paper>
    </Layout>
  );
};

export default ChatBot;
