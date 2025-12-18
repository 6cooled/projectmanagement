import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  MenuItem,
} from "@mui/material";
import API from "../services/api";

const Projects = () => {
  const [open, setOpen] = useState(false);
  const [projects, setProjects] = useState([]);

  const [newProject, setNewProject] = useState({
    name: "",
    status: "",
    deadline: "",
  });

  // 🔹 Fetch projects from backend
  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await API.get("/projects");
      setProjects(res.data);
    } catch (err) {
      console.error("Error fetching projects", err);
    }
  };

  // 🔹 Create project
  const handleCreate = async () => {
    try {
      await API.post("/projects", newProject);
      fetchProjects(); // reload list
      setOpen(false);
      setNewProject({ name: "", status: "", deadline: "" });
    } catch (err) {
      console.error("Error creating project", err);
    }
  };

  return (
    <Box p={3}>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h5" fontWeight="bold">
          Projects
        </Typography>

        <Button variant="contained" onClick={() => setOpen(true)}>
          + Create Project
        </Button>
      </Box>

      <Grid container spacing={3} mt={2}>
        {projects.map((p) => (
          <Grid item xs={12} md={4} key={p._id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{p.name}</Typography>
                <Typography>Status: {p.status}</Typography>
                <Typography>Deadline: {p.deadline}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* 🔹 Create Project Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Create Project</DialogTitle>

        <DialogContent>
          <TextField
            label="Project Name"
            fullWidth
            margin="dense"
            value={newProject.name}
            onChange={(e) =>
              setNewProject({ ...newProject, name: e.target.value })
            }
          />

          <TextField
            select
            label="Status"
            fullWidth
            margin="dense"
            value={newProject.status}
            onChange={(e) =>
              setNewProject({ ...newProject, status: e.target.value })
            }
          >
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="In Progress">In Progress</MenuItem>
            <MenuItem value="Completed">Completed</MenuItem>
          </TextField>

          <TextField
            type="date"
            label="Deadline"
            fullWidth
            margin="dense"
            InputLabelProps={{ shrink: true }}
            value={newProject.deadline}
            onChange={(e) =>
              setNewProject({ ...newProject, deadline: e.target.value })
            }
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCreate}>
            Create
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Projects;
