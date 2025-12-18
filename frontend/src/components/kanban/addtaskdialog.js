import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  Button,
  MenuItem,
} from "@mui/material";
import { useParams } from "react-router-dom";
import API from "../../services/api";

export default function AddTaskDialog({ open, onClose, refreshTasks }) {
  const { id: projectId } = useParams();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [assignee, setAssignee] = useState("");
  const [dueDate, setDueDate] = useState("");

  /* ======================
     CREATE TASK (BACKEND)
     ====================== */
  const handleCreate = async () => {
    if (!title.trim()) return;

    try {
      await API.post("/tasks", {
        title,
        description,
        priority,
        assignee,
        dueDate: dueDate || null,
        projectId,
        status: "todo", // must match kanban status
      });

      // refresh kanban
      refreshTasks();

      // reset + close
      setTitle("");
      setDescription("");
      setPriority("Medium");
      setAssignee("");
      setDueDate("");
      onClose();
    } catch (err) {
      console.error("Task creation failed", err);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>Add New Task</DialogTitle>

      <DialogContent>
        <TextField
          label="Title"
          fullWidth
          margin="dense"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <TextField
          label="Description"
          fullWidth
          margin="dense"
          multiline
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <TextField
          select
          label="Priority"
          fullWidth
          margin="dense"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <MenuItem value="High">High</MenuItem>
          <MenuItem value="Medium">Medium</MenuItem>
          <MenuItem value="Low">Low</MenuItem>
        </TextField>

        <TextField
          label="Assignee"
          fullWidth
          margin="dense"
          value={assignee}
          onChange={(e) => setAssignee(e.target.value)}
        />

        <TextField
          label="Due Date"
          type="date"
          fullWidth
          margin="dense"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          InputLabelProps={{ shrink: true }}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleCreate}>
          Create Task
        </Button>
      </DialogActions>
    </Dialog>
  );
}
