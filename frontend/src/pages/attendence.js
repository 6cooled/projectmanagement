import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Avatar,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Switch,
  Tooltip,
  IconButton,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import API from "../services/api"; // import API

const Attendance = () => {
  const [users, setUsers] = useState([]);

  // Fetch attendance data on mount
  useEffect(() => {
    fetchAttendance();
  }, []);

  // Fetch attendance from backend
  const fetchAttendance = async () => {
    try {
      const res = await API.get("/attendance"); // GET all attendance records
      setUsers(res.data);
    } catch (err) {
      console.error("Failed to fetch attendance:", err);
    }
  };

  // Toggle online/offline status
  const handleToggleOnline = async (id) => {
    try {
      const user = users.find((u) => u.id === id);
      if (!user) return;

      // Update status in backend
      await API.put(`/attendance/${id}`, { online: !user.online });

      // Update state locally after successful update
      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, online: !u.online } : u))
      );
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  // Status chip component
  const getStatusChip = (online) => {
    return online ? (
      <Chip label="Online" color="success" size="small" />
    ) : (
      <Chip label="Offline" color="default" size="small" />
    );
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Attendance Dashboard
      </Typography>

      <TableContainer component={Paper} sx={{ mt: 2 }}>
        <Table>
          <TableHead sx={{ background: "#f5f5f5" }}>
            <TableRow>
              <TableCell>User</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Login Time</TableCell>
              <TableCell>Admin Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {users.map((user) => (
              <TableRow
                key={user.id}
                sx={{ "&:hover": { background: "#f0f7ff" } }}
              >
                <TableCell
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                  <Avatar>{user.name.charAt(0)}</Avatar>
                  {user.name}
                </TableCell>
                <TableCell>{user.role}</TableCell>
                <TableCell>{getStatusChip(user.online)}</TableCell>
                <TableCell>{user.loginTime}</TableCell>
                <TableCell>
                  <Tooltip title="Toggle Online/Offline">
                    <Switch
                      checked={user.online}
                      onChange={() => handleToggleOnline(user.id)}
                    />
                  </Tooltip>
                  <IconButton>
                    <MoreVertIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Attendance;
