import React from "react";
import { Box, Typography, LinearProgress, Paper, Stack } from "@mui/material";
import Kanban from "../components/kanbanboard/kanban";

const Dashboard = () => {
  // Demo task data (later connect backend)
  const totalTasks = 48;
  const completed = 31;
  const inProgress = 10;
  const pending = 7;

  const completedPercent = (completed / totalTasks) * 100;
  const inProgressPercent = (inProgress / totalTasks) * 100;
  const pendingPercent = (pending / totalTasks) * 100;

  return (
    <Box
      sx={{
        p: 4,
        maxWidth: "1200px",
        margin: "0 auto"   // center dashboard
      }}
    >
      {/* TITLE */}
      <Typography
        variant="h4"
        mb={4}
        textAlign="center"
        fontWeight="bold"
      >
        Dashboard Overview
      </Typography>

      {/* PROGRESS BARS */}
      <Paper sx={{ p: 4, borderRadius: 3, mb: 5 }}>
        <Typography mb={1}>✅ Completed Tasks</Typography>
        <LinearProgress
          variant="determinate"
          value={completedPercent}
          sx={{ height: 10, borderRadius: 5, mb: 3 }}
        />

        <Typography mb={1}>🟡 In Progress Tasks</Typography>
        <LinearProgress
          variant="determinate"
          value={inProgressPercent}
          sx={{ height: 10, borderRadius: 5, mb: 3 }}
          color="warning"
        />

        <Typography mb={1}>🔴 Pending / Blocked Tasks</Typography>
        <LinearProgress
          variant="determinate"
          value={pendingPercent}
          sx={{ height: 10, borderRadius: 5 }}
          color="error"
        />
      </Paper>

      {/* KANBAN BOARD */}
      <Kanban />
    </Box>
  );
};

export default Dashboard;

