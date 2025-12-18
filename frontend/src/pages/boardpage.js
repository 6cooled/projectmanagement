import React, { useEffect, useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import { Link, useParams } from "react-router-dom";
import Board from "../components/kanban/kanbanboard";
import AddTaskDialog from "../components/kanban/addtaskdialog";

export default function BoardPage() {
  const { id: projectId } = useParams(); // route: /project/:id/board
  const [openAdd, setOpenAdd] = useState(false);
  const [initialData, setInitialData] = useState(null);

  // Load saved board from localStorage for this project
  useEffect(() => {
    const raw = localStorage.getItem(`kanban_${projectId}`);
    if (raw) {
      try {
        setInitialData(JSON.parse(raw));
      } catch (e) {
        console.warn("Failed to parse kanban data", e);
      }
    } else {
      // default initial structure
      setInitialData({
        columns: {
          todo: { id: "todo", title: "To Do", taskIds: [] },
          inprogress: { id: "inprogress", title: "In Progress", taskIds: [] },
          review: { id: "review", title: "Review", taskIds: [] },
          done: { id: "done", title: "Done", taskIds: [] }
        },
        columnOrder: ["todo", "inprogress", "review", "done"],
        tasks: {}
      });
    }
  }, [projectId]);

  if (!initialData) return <Typography>Loading board...</Typography>;

  return (
    <Box p={3}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h4">Project Board — {projectId}</Typography>
        <Box>
          <Button variant="outlined" component={Link} to="/projects" sx={{ mr: 1 }}>
            Back to Projects
          </Button>
          <Button variant="contained" onClick={() => setOpenAdd(true)}>
            + Add Task
          </Button>
        </Box>
      </Box>

      <Board initialData={initialData} projectId={projectId} />

      <AddTaskDialog
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        projectId={projectId}
        onCreated={(task) => {
          // Board persists to localStorage — Board will update automatically if it reads from storage,
          // but we can design Board to accept a callback; for simplicity AddTaskDialog will write to storage.
        }}
      />
    </Box>
  );
}
