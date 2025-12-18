import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  MenuItem,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from "@mui/material";
import API from "../services/api"; // import API

const Leave = () => {
  const [leaves, setLeaves] = useState([]);
  const [form, setForm] = useState({
    type: "Leave",
    from: "",
    to: "",
  });

  // Fetch leaves on mount
  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const res = await API.get("/leave"); // GET leave requests
      setLeaves(res.data);
    } catch (err) {
      console.error("Failed to fetch leaves:", err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleApply = async () => {
    if (!form.from || !form.to) return;

    try {
      await API.post("/leave", form); // POST new leave
      setForm({ type: "Leave", from: "", to: "" });
      fetchLeaves(); // refresh list
    } catch (err) {
      console.error("Failed to apply leave:", err);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await API.put(`/leave/${id}`, { status }); // update leave status
      fetchLeaves(); // refresh list
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  const getStatusChip = (status) => {
    switch (status) {
      case "Approved":
        return <Chip label="Approved" color="success" size="small" />;
      case "Rejected":
        return <Chip label="Rejected" color="error" size="small" />;
      default:
        return <Chip label="Pending" color="warning" size="small" />;
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Leave / WFH Dashboard
      </Typography>

      {/* APPLY FORM */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <Typography variant="h6" mb={2}>
          Apply for Leave / WFH
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 2,
            alignItems: "center",
          }}
        >
          <TextField
            select
            label="Type"
            name="type"
            value={form.type}
            onChange={handleInputChange}
            size="small"
          >
            <MenuItem value="Leave">Leave</MenuItem>
            <MenuItem value="WFH">WFH</MenuItem>
          </TextField>
          <TextField
            label="From"
            type="date"
            value={form.from}
            onChange={(e) => handleDateChange("from", e.target.value)}
            size="small"
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            label="To"
            type="date"
            value={form.to}
            onChange={(e) => handleDateChange("to", e.target.value)}
            size="small"
            InputLabelProps={{ shrink: true }}
          />
          <Button variant="contained" color="primary" onClick={handleApply}>
            Apply
          </Button>
        </Box>
      </Paper>

      {/* LEAVE LIST */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ background: "#f5f5f5" }}>
            <TableRow>
              <TableCell>Employee</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>From</TableCell>
              <TableCell>To</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Admin Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {leaves.map((leave) => (
              <TableRow
                key={leave._id || leave.id}
                sx={{ "&:hover": { background: "#f0f7ff" } }}
              >
                <TableCell>{leave.name}</TableCell>
                <TableCell>{leave.type}</TableCell>
                <TableCell>{leave.from}</TableCell>
                <TableCell>{leave.to}</TableCell>
                <TableCell>{getStatusChip(leave.status)}</TableCell>
                <TableCell>
                  <Button
                    size="small"
                    color="success"
                    onClick={() => handleStatusChange(leave._id, "Approved")}
                  >
                    Approve
                  </Button>
                  <Button
                    size="small"
                    color="error"
                    onClick={() => handleStatusChange(leave._id, "Rejected")}
                  >
                    Reject
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Leave;
