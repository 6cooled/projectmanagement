import React, { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Stack,
  Grid
} from "@mui/material";

import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import CoffeeIcon from "@mui/icons-material/LocalCafe";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

import API from "../services/api"; // import API

// Helper to format time
const getTime = () =>
  new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

// Calculate difference in hours
const diffHours = (start, end) => {
  if (!start || !end) return "0h 0m";

  const today = new Date().toDateString();

  const startTime = new Date(`${today} ${start}`);
  const endTime = new Date(`${today} ${end}`);

  if (isNaN(startTime) || isNaN(endTime)) return "0h 0m";

  const diff = endTime - startTime;

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  return `${hours}h ${minutes}m`;
};

const Timesheet = () => {
  const [timesheet, setTimesheet] = useState({
    login: null,
    breakStart: null,
    breakEnd: null,
    logout: null,
  });

  // Fetch today's timesheet from backend
  useEffect(() => {
    fetchTimesheet();
  }, []);

  const fetchTimesheet = async () => {
    try {
      const res = await API.get("/timesheet/today"); // GET today's timesheet
      if (res.data) setTimesheet(res.data);
    } catch (err) {
      console.error("Failed to fetch timesheet:", err);
    }
  };

  // Handle marking actions
  const handleAction = async (field) => {
    const time = getTime();
    try {
      await API.put("/timesheet", { [field]: time }); // Update field in backend
      setTimesheet((prev) => ({ ...prev, [field]: time }));
    } catch (err) {
      console.error(`Failed to mark ${field}:`, err);
    }
  };

  return (
    <Box>
      <Typography variant="h5" mb={3} fontWeight="bold">
        🕒 Timesheet Tracking
      </Typography>

      <Grid container spacing={3}>
        {/* ACTION BUTTONS */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography fontWeight="bold" mb={2}>
              Employee Actions
            </Typography>

            <Stack spacing={2}>
              <Button
                startIcon={<LoginIcon />}
                variant="contained"
                onClick={() => handleAction("login")}
                disabled={!!timesheet.login}
              >
                Mark Login
              </Button>

              <Button
                startIcon={<CoffeeIcon />}
                color="warning"
                variant="contained"
                onClick={() => handleAction("breakStart")}
                disabled={!!timesheet.breakStart}
              >
                Start Break
              </Button>

              <Button
                startIcon={<PlayArrowIcon />}
                color="info"
                variant="contained"
                onClick={() => handleAction("breakEnd")}
                disabled={!!timesheet.breakEnd}
              >
                End Break
              </Button>

              <Button
                startIcon={<LogoutIcon />}
                color="error"
                variant="contained"
                onClick={() => handleAction("logout")}
                disabled={!!timesheet.logout}
              >
                Logout
              </Button>
            </Stack>
          </Paper>
        </Grid>

        {/* RESULT DISPLAY */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography fontWeight="bold" mb={2}>
              Today’s Summary
            </Typography>

            <Stack spacing={1.5}>
              <Typography>✅ Login: {timesheet.login || "--"}</Typography>
              <Typography>☕ Break Start: {timesheet.breakStart || "--"}</Typography>
              <Typography>▶ Break End: {timesheet.breakEnd || "--"}</Typography>
              <Typography>❌ Logout: {timesheet.logout || "--"}</Typography>

              <Typography mt={2} fontWeight="bold" color="primary">
                ⏱ Total Work: {diffHours(timesheet.login, timesheet.logout)}
              </Typography>

              {timesheet.breakStart && timesheet.breakEnd && (
                <Typography color="warning.main">
                  ☕ Break Time: {diffHours(timesheet.breakStart, timesheet.breakEnd)}
                </Typography>
              )}
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Timesheet;
