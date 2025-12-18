import React from "react";
import { Card, CardContent, Typography, List, ListItem } from "@mui/material";

export default function RecentProjects() {
  const projects = [
    "Website Redesign",
    "Mobile App Development",
    "Cloud Migration",
    "Backend Optimization",
    "Security Patch Update"
  ];

  return (
    <Card style={{ width: "100%", marginTop: "20px", borderRadius: "12px" }}>
      <CardContent>
        <Typography variant="h6" style={{ marginBottom: "10px" }}>
          Recent Projects
        </Typography>

        <List>
          {projects.map((p, index) => (
            <ListItem key={index} style={{ borderBottom: "1px solid #eee" }}>
              {p}
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
}
