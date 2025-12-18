import React, { useEffect, useState } from "react";
import { Box, Paper, Typography, Grid } from "@mui/material";
import API from "../../services/api";

export default function AnalyticsSection({ projectId }) {
  const [stats, setStats] = useState({
    todo: 0,
    inprogress: 0,
    done: 0,
  });

  /* 🔹 Fetch analytics from backend */
  useEffect(() => {
    if (!projectId) return;

    API.get(`/analytics/project/${projectId}`)
      .then((res) => setStats(res.data))
      .catch(console.error);
  }, [projectId]);

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" sx={{ mb: 3 }}>
        Project Analytics
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, textAlign: "center", bgcolor: "#e3f2fd" }}>
            <Typography variant="h4">{stats.todo}</Typography>
            <Typography>To Do Tasks</Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, textAlign: "center", bgcolor: "#fff3e0" }}>
            <Typography variant="h4">{stats.inprogress}</Typography>
            <Typography>In Progress</Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, textAlign: "center", bgcolor: "#e8f5e9" }}>
            <Typography variant="h4">{stats.done}</Typography>
            <Typography>Completed</Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
