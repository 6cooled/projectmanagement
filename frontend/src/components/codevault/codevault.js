import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  IconButton
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";

export default function CodeVault() {
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("");
  const [savedCodes, setSavedCodes] = useState([]);

  // Load saved codes from LocalStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("codes")) || [];
    setSavedCodes(stored);
  }, []);

  // Save code
  const handleSave = () => {
    if (!title || !code) {
      alert("Title and Code are required!");
      return;
    }

    const newCode = {
      id: Date.now(),
      title,
      code,
    };

    const updated = [...savedCodes, newCode];
    setSavedCodes(updated);
    localStorage.setItem("codes", JSON.stringify(updated));

    setTitle("");
    setCode("");
  };

  // Delete code
  const handleDelete = (id) => {
    const updated = savedCodes.filter((item) => item.id !== id);
    setSavedCodes(updated);
    localStorage.setItem("codes", JSON.stringify(updated));
  };

  // Copy code
  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    alert("Code Copied!");
  };

  return (
    <Box>
      <Typography variant="h4" mb={3}>
        Developer Code Vault 👨‍💻
      </Typography>

      {/* ADD CODE */}
      <Card sx={{ mb: 4 }}>
        <CardContent>

          <TextField
            fullWidth
            label="Title (Ex: Login API, Register Page)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            multiline
            rows={6}
            label="Paste your code here..."
            value={code}
            onChange={(e) => setCode(e.target.value)}
            sx={{ mb: 2, fontFamily: "monospace" }}
          />

          <Button variant="contained" onClick={handleSave}>
            Save Code
          </Button>

        </CardContent>
      </Card>

      {/* SAVED CODES */}
      <Typography variant="h5" mb={2}>
        Saved Codes
      </Typography>

      {savedCodes.length === 0 ? (
        <Typography>No codes saved yet...</Typography>
      ) : (
        savedCodes.map((item) => (
          <Card key={item.id} sx={{ mb: 2 }}>
            <CardContent>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography variant="h6">{item.title}</Typography>

                <Box>
                  <IconButton onClick={() => handleCopy(item.code)}>
                    <ContentCopyIcon />
                  </IconButton>

                  <IconButton onClick={() => handleDelete(item.id)}>
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </Box>

              <Box
                sx={{
                  background: "#0f172a",
                  color: "#38bdf8",
                  p: 2,
                  borderRadius: "8px",
                  mt: 2,
                  whiteSpace: "pre-wrap",
                  fontFamily: "monospace",
                  overflowX: "auto"
                }}
              >
                {item.code}
              </Box>

            </CardContent>
          </Card>
        ))
      )}
    </Box>
  );
}
