import React from "react";
import {
  Box,
  TextField,
  MenuItem,
  InputAdornment,
  Button,
  Paper,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

const TaskFilterBar = () => {
  return (
    <Paper
      elevation={2}
      sx={{
        p: 2,
        mb: 4,
        borderRadius: 3,
      }}
    >
      <Box display="flex" gap={2} flexWrap="wrap">

        {/* Main Search */}
        <TextField
          fullWidth
          placeholder="Search by Task / Project / Member / Status"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{ flex: 2, minWidth: "250px" }}
        />

        {/* Status */}
        <TextField
          select
          label="Status"
          defaultValue=""
          sx={{ minWidth: 150 }}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="todo">To Do</MenuItem>
          <MenuItem value="progress">In Progress</MenuItem>
          <MenuItem value="completed">Completed</MenuItem>
          <MenuItem value="blocked">Blocked</MenuItem>
        </TextField>

        {/* Priority */}
        <TextField
          select
          label="Priority"
          defaultValue=""
          sx={{ minWidth: 150 }}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="high">High</MenuItem>
          <MenuItem value="medium">Medium</MenuItem>
          <MenuItem value="low">Low</MenuItem>
        </TextField>

        {/* Developer */}
        <TextField
          select
          label="Developer"
          defaultValue=""
          sx={{ minWidth: 170 }}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="john">John</MenuItem>
          <MenuItem value="priya">Priya</MenuItem>
          <MenuItem value="rahul">Rahul</MenuItem>
          <MenuItem value="sneha">Sneha</MenuItem>
        </TextField>

        {/* Date */}
        <TextField
          type="date"
          label="Date"
          InputLabelProps={{ shrink: true }}
          sx={{ minWidth: 160 }}
        />

        {/* Apply Button */}
        <Button variant="contained" sx={{ px: 4 }}>
          Apply
        </Button>
      </Box>
    </Paper>
  );
};

export default TaskFilterBar;
