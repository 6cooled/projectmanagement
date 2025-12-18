import { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
} from "@mui/material";

export default function TaskPage() {
  const [open, setOpen] = useState(false);
  const [task, setTask] = useState({
    name: "",
    assignedTo: "",
    priority: "",
    status: "",
    due: "",
  });

  const [tasks, setTasks] = useState([]);

  const handleAddTask = () => {
    setTasks([...tasks, task]);
    setTask({ name: "", assignedTo: "", priority: "", status: "", due: "" });
    setOpen(false);
  };

  return (
    <Box p={3}>
      <Card>
        <CardContent>
          <Box display="flex" justifyContent="space-between">
            <Typography variant="h5">Task List</Typography>
            <Button variant="contained" onClick={() => setOpen(true)}>
              + Add Task
            </Button>
          </Box>

          <Table sx={{ mt: 2 }}>
            <TableHead>
              <TableRow>
                <TableCell>Task Name</TableCell>
                <TableCell>Assigned To</TableCell>
                <TableCell>Priority</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Due Date</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {tasks.map((t, index) => (
                <TableRow key={index}>
                  <TableCell>{t.name}</TableCell>
                  <TableCell>{t.assignedTo}</TableCell>
                  <TableCell>{t.priority}</TableCell>
                  <TableCell>{t.status}</TableCell>
                  <TableCell>{t.due}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add Task Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Add New Task</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            margin="dense"
            label="Task Name"
            value={task.name}
            onChange={(e) => setTask({ ...task, name: e.target.value })}
          />
          <TextField
            fullWidth
            margin="dense"
            label="Assigned To"
            value={task.assignedTo}
            onChange={(e) => setTask({ ...task, assignedTo: e.target.value })}
          />
          <TextField
            fullWidth
            margin="dense"
            label="Priority"
            value={task.priority}
            onChange={(e) => setTask({ ...task, priority: e.target.value })}
          />
          <TextField
            fullWidth
            margin="dense"
            label="Status"
            value={task.status}
            onChange={(e) => setTask({ ...task, status: e.target.value })}
          />
          <TextField
            fullWidth
            margin="dense"
            label="Due Date"
            value={task.due}
            onChange={(e) => setTask({ ...task, due: e.target.value })}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleAddTask}>
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
