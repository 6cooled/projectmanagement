import React from "react";
import {
  Grid,
  Box,
  Typography,
  Paper,
  LinearProgress
} from "@mui/material";

import Kanban from "../components/Kanban";
import ActivityLog from "../components/activitylog/activity";
import TaskFilterBar from "../components/taskfilter/taskfilterbar";

const Dashboard = () => {
  // ✅ Dummy data (connect backend later)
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
        marginLeft: "240px", // sidebar width
        marginTop: "70px", // navbar height
        padding: 3,
      }}
    >
      {/* ✅ TITLE */}
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Dashboard Overview
      </Typography>

      {/* ✅ FILTER BAR */}
      <Box mb={4}>
        <TaskFilterBar />
      </Box>

      {/* ✅ TASK PROGRESS */}
      <Paper sx={{ p: 3, borderRadius: 3, mb: 4 }}>
        <Typography mb={1}>✅ Completed Tasks</Typography>
        <LinearProgress
          variant="determinate"
          value={completedPercent}
          sx={{ height: 10, borderRadius: 5, mb: 2 }}
        />

        <Typography mb={1}>🟡 In Progress Tasks</Typography>
        <LinearProgress
          variant="determinate"
          value={inProgressPercent}
          sx={{ height: 10, borderRadius: 5, mb: 2 }}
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

      {/* ✅ BOTOM PART - KANBAN + ACTIVITY LOG */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Kanban />
        </Grid>

        <Grid item xs={12} md={4}>
          <ActivityLog />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;

