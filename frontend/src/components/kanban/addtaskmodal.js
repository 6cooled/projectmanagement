import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem
} from "@mui/material";

export default function AddTaskModal({ open, onClose, onSave }) {
  const [task, setTask] = React.useState({
    title: "",
    description: "",
    status: "todo"
  });

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Add New Task</DialogTitle>

      <DialogContent>
        <TextField
          fullWidth
          label="Task Title"
          name="title"
          value={task.title}
          onChange={handleChange}
          sx={{ my: 1 }}
        />

        <TextField
          fullWidth
          label="Description"
          name="description"
          value={task.description}
          onChange={handleChange}
          multiline
          minRows={3}
          sx={{ my: 1 }}
        />

        <TextField
          fullWidth
          select
          label="Status"
          name="status"
          value={task.status}
          onChange={handleChange}
          sx={{ my: 1 }}
        >
          <MenuItem value="todo">To Do</MenuItem>
          <MenuItem value="inprogress">In Progress</MenuItem>
          <MenuItem value="done">Done</MenuItem>
        </TextField>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={() => onSave(task)}>
          Add Task
        </Button>
      </DialogActions>
    </Dialog>
  );
}
