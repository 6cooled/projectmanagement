import React from "react";
import {
  Box,
  Paper,
  Typography,
  Stack,
  Avatar
} from "@mui/material";

import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot
} from "@mui/lab";

import EditIcon from "@mui/icons-material/Edit";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import DoneIcon from "@mui/icons-material/Done";
import BlockIcon from "@mui/icons-material/Block";

const logs = [
  { action: "updated task", task: "UI Fix", user: "Sairam", time: "10:30 AM", icon: <EditIcon />, color: "primary" },
  { action: "created project", task: "Travel Planner", user: "Admin", time: "9:45 AM", icon: <AddCircleIcon />, color: "success" },
  { action: "completed task", task: "Login Page", user: "Rahul", time: "9:10 AM", icon: <DoneIcon />, color: "success" },
  { action: "blocked task", task: "Payment Gateway", user: "Meena", time: "8:40 AM", icon: <BlockIcon />, color: "error" },
  { action: "updated task", task: "API Integration", user: "Ajay", time: "8:05 AM", icon: <EditIcon />, color: "warning" },
];

const ActivityLog = () => {
  return (
    <Paper
      elevation={3}
      sx={{
        p: 2,
        borderRadius: 3,
        height: "75vh",
        overflowY: "auto"
      }}
    >
      <Typography variant="h6" fontWeight="bold" mb={2}>
        📌 Activity Log
      </Typography>

      <Timeline>
        {logs.map((log, index) => (
          <TimelineItem key={index}>
            <TimelineSeparator>
              <TimelineDot color={log.color}>
                {log.icon}
              </TimelineDot>
              {index !== logs.length - 1 && <TimelineConnector />}
            </TimelineSeparator>

            <TimelineContent>
              <Paper
                elevation={1}
                sx={{
                  p: 2,
                  borderRadius: 2
                }}
              >
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Avatar sx={{ bgcolor: "#1976d2" }}>
                    {log.user[0]}
                  </Avatar>

                  <Box>
                    <Typography fontWeight="bold">
                      {log.user}
                    </Typography>

                    <Typography fontSize="14px">
                      {log.action} <b>"{log.task}"</b>
                    </Typography>

                    <Typography fontSize="12px" color="gray">
                      ⏰ {log.time}
                    </Typography>
                  </Box>
                </Stack>
              </Paper>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </Paper>
  );
};

export default ActivityLog;
