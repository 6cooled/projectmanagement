import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Stack,
  Chip,
  Avatar,
  Divider
} from "@mui/material";

import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

const initialData = {
  todo: [
    { id: "1", text: "Create login UI", priority: "High", due: "05 Aug", user: "S" },
    { id: "2", text: "Fix sidebar bug", priority: "Medium", due: "07 Aug", user: "A" },
  ],
  inProgress: [
    { id: "3", text: "Dashboard design", priority: "High", due: "09 Aug", user: "S" },
  ],
  completed: [
    { id: "4", text: "Setup project", priority: "Low", due: "01 Aug", user: "R" },
    { id: "5", text: "Database created", priority: "Low", due: "02 Aug", user: "T" },
  ],
  blocked: [
    { id: "6", text: "Payment gateway", priority: "High", due: "10 Aug", user: "M" }
  ],
};

const getPriorityColor = (priority) => {
  if (priority === "High") return "error";
  if (priority === "Medium") return "warning";
  return "success";
};

const Column = ({ columnId, title, color, tasks }) => {
  return (
    <Paper
      elevation={3}
      sx={{
        p: 2,
        width: "260px",
        borderTop: `5px solid ${color}`,
        height: "75vh",
        overflowY: "auto",
      }}
    >
      <Typography variant="h6" mb={2} textAlign="center" fontWeight="bold">
        {title}
      </Typography>

      <Droppable droppableId={columnId}>
        {(provided) => (
          <Stack
            spacing={2}
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {tasks.map((task, index) => (
              <Draggable key={task.id} draggableId={task.id} index={index}>
                {(provided) => (
                  <Paper
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                    }}
                  >
                    <Typography fontWeight="600">
                      {task.text}
                    </Typography>

                    <Divider sx={{ my: 1 }} />

                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Chip
                        label={task.priority}
                        color={getPriorityColor(task.priority)}
                        size="small"
                      />

                      <Typography fontSize="12px" color="gray">
                        ⏰ {task.due}
                      </Typography>

                      <Avatar sx={{ width: 28, height: 28, fontSize: "14px" }}>
                        {task.user}
                      </Avatar>
                    </Stack>
                  </Paper>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </Stack>
        )}
      </Droppable>
    </Paper>
  );
};

const Kanban = () => {
  const [data, setData] = useState(initialData);

  const onDragEnd = (result) => {
    const { source, destination } = result;

    // dropped outside
    if (!destination) return;

    const sourceCol = source.droppableId;
    const destCol = destination.droppableId;

    const sourceTasks = Array.from(data[sourceCol]);
    const destTasks = Array.from(data[destCol]);

    const [movedTask] = sourceTasks.splice(source.index, 1);

    if (sourceCol === destCol) {
      sourceTasks.splice(destination.index, 0, movedTask);
      setData({ ...data, [sourceCol]: sourceTasks });
    } else {
      destTasks.splice(destination.index, 0, movedTask);
      setData({
        ...data,
        [sourceCol]: sourceTasks,
        [destCol]: destTasks,
      });
    }
  };

  return (
    <Box>
      <Typography variant="h5" mb={3} fontWeight="bold">
        📌 Live Task Board
      </Typography>

      <DragDropContext onDragEnd={onDragEnd}>
        <Stack
          direction="row"
          spacing={3}
          sx={{
            overflowX: "auto",
            pb: 2
          }}
        >
          <Column title="🔴 To Do" columnId="todo" tasks={data.todo} color="#e53935" />
          <Column title="🟡 In Progress" columnId="inProgress" tasks={data.inProgress} color="#fbc02d" />
          <Column title="✅ Completed" columnId="completed" tasks={data.completed} color="#43a047" />
          <Column title="⛔ Blocked" columnId="blocked" tasks={data.blocked} color="#6d4c41" />
        </Stack>
      </DragDropContext>
    </Box>
  );
};

export default Kanban;
