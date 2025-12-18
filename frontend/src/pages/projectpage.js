import React, { useEffect, useState } from "react";
import { Box, Tabs, Tab, Typography, Button } from "@mui/material";
import { Link, useParams } from "react-router-dom";

import KanbanBoard from "../components/kanban/kanbanboard";
import AddTaskModal from "../components/kanban/addtaskmodal";
import ActivityTimeline from "../components/activity/activitytimeline";
import FilesSection from "../components/files/filesection";
import AnalyticsSection from "../components/analytics/analyticssection";

import API from "../services/api";

export default function ProjectPage() {
  const { id: projectId } = useParams();

  const [project, setProject] = useState(null);
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState(false);

  // Kanban tasks
  const [tasks, setTasks] = useState({
    todo: [],
    inprogress: [],
    done: [],
  });

  // 🔹 Fetch project details
  useEffect(() => {
    API.get(`/projects/${projectId}`)
      .then((res) => setProject(res.data))
      .catch((err) => console.error("Error loading project", err));
  }, [projectId]);

  const handleTabChange = (e, newValue) => setTab(newValue);

  if (!project) return <Typography>Loading project...</Typography>;

  return (
    <Box p={3}>
      {/* 🔹 Project Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h4" fontWeight="bold">
          {project.name}
        </Typography>

        <Box>
          <Button
            component={Link}
            to={`/project/${projectId}/board`}
            sx={{ mr: 1 }}
          >
            Open Board
          </Button>

          <Button
            variant="contained"
            color="primary"
            onClick={() => setOpen(true)}
          >
            Add Task
          </Button>
        </Box>
      </Box>

      {/* 🔹 Tabs */}
      <Tabs value={tab} onChange={handleTabChange} sx={{ mb: 3 }}>
        <Tab label="Kanban" />
        <Tab label="Activity" />
        <Tab label="Files" />
        <Tab label="Analytics" />
      </Tabs>

      {/* 🔹 Tab Content */}
      {tab === 0 && <KanbanBoard tasks={tasks} setTasks={setTasks} />}
      {tab === 1 && <ActivityTimeline projectId={projectId} />}
      {tab === 2 && <FilesSection projectId={projectId} />}
       {tab === 3 && <AnalyticsSection projectId={projectId} />}


      {/* 🔹 Add Task Modal */}
      <AddTaskModal
        open={open}
        onClose={() => setOpen(false)}
        onSave={(task) => {
          setTasks((prev) => ({
            ...prev,
            todo: [
              ...prev.todo,
              { id: Date.now().toString(), content: task },
            ],
          }));
          setOpen(false);
        }}
      />
    </Box>
  );
}
