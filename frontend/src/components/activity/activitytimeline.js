import React, { useEffect, useState } from "react";
import { Box, Typography, List, ListItem, ListItemText } from "@mui/material";
import API from "../../services/api";

export default function ActivityTimeline({ projectId }) {
  const [activities, setActivities] = useState([]);

  /* 🔹 Fetch activity from backend */
  useEffect(() => {
    if (!projectId) return;

    API.get(`/activity/project/${projectId}`)
      .then((res) => setActivities(res.data))
      .catch(console.error);
  }, [projectId]);

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Activity Timeline
      </Typography>

      {activities.length === 0 ? (
        <Typography color="text.secondary">
          No activity yet
        </Typography>
      ) : (
        <List>
          {activities.map((act) => (
            <ListItem
              key={act._id}
              sx={{ mb: 1, bgcolor: "#f5f5f5", borderRadius: 1 }}
            >
              <ListItemText
                primary={act.text}
                secondary={new Date(act.createdAt).toLocaleString()}
              />
            </ListItem>
          ))}
        </List>
      )}
    </Box>
  );
}
