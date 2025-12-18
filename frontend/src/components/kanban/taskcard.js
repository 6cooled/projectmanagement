import React from "react";
import { Card, CardContent, Typography, Box, Chip } from "@mui/material";
import { format } from "date-fns";

export default function TaskCard({ task }) {
  return (
    <Card sx={{ cursor: "grab" }}>
      <CardContent sx={{ p: 1 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="subtitle2" fontWeight="600">
            {task.title}
          </Typography>
          <Chip
            label={task.priority || "Medium"}
            size="small"
            sx={{
              textTransform: "capitalize",
              bgcolor: task.priority === "High" ? "rgba(255,82,82,0.12)" : undefined
            }}
          />
        </Box>

        {task.assignee && (
          <Typography variant="caption" display="block" sx={{ mt: 1 }}>
            {task.assignee}
          </Typography>
        )}

        {task.dueDate && (
          <Typography variant="caption" color="text.secondary" display="block">
            Due: {format(new Date(task.dueDate), "dd MMM yyyy")}
          </Typography>
        )}

        <Typography variant="body2" sx={{ mt: 1 }} noWrap>
          {task.description}
        </Typography>
      </CardContent>
    </Card>
  );
}
