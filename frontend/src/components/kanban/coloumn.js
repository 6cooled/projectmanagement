import React from "react";
import { Box, Paper, Typography } from "@mui/material";
import { Droppable, Draggable } from "react-beautiful-dnd";
import TaskCard from "./taskcard";

export default function Column({ column, tasks }) {
  return (
    <Paper elevation={3} sx={{ width: 320, minWidth: 280, maxHeight: "70vh", overflowY: "auto", p: 1 }}>
      <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 1, px: 1 }}>
        {column.title}
      </Typography>

      <Droppable droppableId={column.id} type="TASK">
        {(provided, snapshot) => (
          <Box
            ref={provided.innerRef}
            {...provided.droppableProps}
            sx={{
              minHeight: 50,
              transition: "background-color 0.2s",
              backgroundColor: snapshot.isDraggingOver ? "rgba(0,0,0,0.04)" : "transparent",
              p: 1
            }}
          >
            {tasks.map((task, index) => (
              <Draggable draggableId={task.id} index={index} key={task.id}>
                {(dragProvided, dragSnapshot) => (
                  <div
                    ref={dragProvided.innerRef}
                    {...dragProvided.draggableProps}
                    {...dragProvided.dragHandleProps}
                    style={{
                      marginBottom: 8,
                      ...dragProvided.draggableProps.style
                    }}
                  >
                    <TaskCard task={task} />
                  </div>
                )}
              </Draggable>
            ))}

            {provided.placeholder}
          </Box>
        )}
      </Droppable>
    </Paper>
  );
}
