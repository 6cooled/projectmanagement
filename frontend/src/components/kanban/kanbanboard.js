import React, { useEffect, useState } from "react";
import { Box, Paper, Typography, Grid, Card, CardContent } from "@mui/material";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { useParams } from "react-router-dom";
import API from "../../services/api";

const KanbanBoard = () => {
  const { id: projectId } = useParams();

  const [columns, setColumns] = useState({
    todo: { name: "To Do", items: [] },
    inprogress: { name: "In Progress", items: [] },
    done: { name: "Done", items: [] },
  });

  /* =======================
     FETCH TASKS FROM BACKEND
     ======================= */
  useEffect(() => {
    fetchTasks();
  }, [projectId]);

  const fetchTasks = async () => {
    try {
      const res = await API.get(`/tasks/project/${projectId}`);
      const tasks = res.data;

      setColumns({
        todo: {
          name: "To Do",
          items: tasks.filter((t) => t.status === "todo"),
        },
        inprogress: {
          name: "In Progress",
          items: tasks.filter((t) => t.status === "inprogress"),
        },
        done: {
          name: "Done",
          items: tasks.filter((t) => t.status === "done"),
        },
      });
    } catch (err) {
      console.error("Error loading tasks", err);
    }
  };

  /* =======================
     DRAG & DROP HANDLER
     ======================= */
  const onDragEnd = async (result) => {
    const { source, destination } = result;
    if (!destination) return;

    const sourceCol = columns[source.droppableId];
    const destCol = columns[destination.droppableId];

    const sourceItems = [...sourceCol.items];
    const destItems = [...destCol.items];

    const [movedTask] = sourceItems.splice(source.index, 1);

    if (source.droppableId !== destination.droppableId) {
      try {
        // 🔹 Update task status
        await API.put(`/tasks/${movedTask._id}/status`, {
          status: destination.droppableId,
        });

        // 🔹 Log activity
        await API.post("/activity", {
          projectId,
          text: `Task "${movedTask.title}" moved to ${destination.droppableId.toUpperCase()}`,
        });

        movedTask.status = destination.droppableId;
        destItems.splice(destination.index, 0, movedTask);
      } catch (err) {
        console.error("Error moving task", err);
        return;
      }
    } else {
      sourceItems.splice(destination.index, 0, movedTask);
    }

    setColumns({
      ...columns,
      [source.droppableId]: { ...sourceCol, items: sourceItems },
      [destination.droppableId]: { ...destCol, items: destItems },
    });
  };

  /* =======================
     UI
     ======================= */
  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Grid container spacing={2}>
        {Object.entries(columns).map(([colId, column]) => (
          <Grid item xs={12} md={4} key={colId}>
            <Paper sx={{ p: 2, bgcolor: "#f4f5f7" }}>
              <Typography variant="h6" mb={2}>
                {column.name} ({column.items.length})
              </Typography>

              <Droppable droppableId={colId}>
                {(provided, snapshot) => (
                  <Box
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    sx={{
                      minHeight: 200,
                      p: 1,
                      borderRadius: 1,
                      bgcolor: snapshot.isDraggingOver
                        ? "#e3f2fd"
                        : "#f4f5f7",
                    }}
                  >
                    {column.items.map((task, index) => (
                      <Draggable
                        key={task._id}
                        draggableId={task._id}
                        index={index}
                      >
                        {(provided, snapshot) => (
                          <Card
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            sx={{
                              mb: 1,
                              bgcolor: snapshot.isDragging
                                ? "#bbdefb"
                                : "#fff",
                            }}
                          >
                            <CardContent>
                              <Typography fontWeight="500">
                                {task.title}
                              </Typography>
                            </CardContent>
                          </Card>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </Box>
                )}
              </Droppable>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </DragDropContext>
  );
};

export default KanbanBoard;
