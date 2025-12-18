import React, { useState } from "react";
import { Box, Typography, Button, List, ListItem, ListItemText } from "@mui/material";

export default function FilesSection() {
  const [files, setFiles] = useState([]);

  const handleUpload = (event) => {
    const uploaded = Array.from(event.target.files);
    setFiles([...files, ...uploaded]);
  };

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Files
      </Typography>

      <Button variant="contained" component="label">
        Upload File
        <input type="file" hidden multiple onChange={handleUpload} />
      </Button>

      <List sx={{ mt: 2 }}>
        {files.map((file, index) => (
          <ListItem key={index} sx={{ bgcolor: "#f1f1f1", mb: 1, borderRadius: 1 }}>
            <ListItemText primary={file.name} />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}
