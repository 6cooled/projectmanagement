import React, { useState } from "react";
import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider
} from "@mui/material";

/* ICONS */
import ChatIcon from "@mui/icons-material/Chat";
import CampaignIcon from "@mui/icons-material/Campaign";
import GroupsIcon from "@mui/icons-material/Groups";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import PsychologyIcon from "@mui/icons-material/Psychology";
import BrushIcon from "@mui/icons-material/Brush";
import SettingsIcon from "@mui/icons-material/Settings";
import EventIcon from "@mui/icons-material/Event";
import AlarmIcon from "@mui/icons-material/Alarm";
import AttachFileIcon from "@mui/icons-material/AttachFile";

export default function CollaborationSidebar({ onSelect }) {
  const [active, setActive] = useState("Team Chat");

  const mainItems = [
    { name: "Team Chat", icon: <ChatIcon /> },
    { name: "Meeting Scheduler", icon: <EventIcon /> },
    { name: "Reminders", icon: <AlarmIcon /> },
    { name: "File Sharing", icon: <AttachFileIcon /> },
  ];

  const channels = [
    { name: "Announcements", icon: <CampaignIcon /> },
    { name: "Dev Team", icon: <GroupsIcon /> },
    { name: "Analytics", icon: <AnalyticsIcon /> },
    { name: "AI Research", icon: <PsychologyIcon /> },
    { name: "UI/UX", icon: <BrushIcon /> },
    { name: "DevOps", icon: <SettingsIcon /> },
  ];

  const handleClick = (name) => {
    setActive(name);
    if (onSelect) onSelect(name);
  };

  return (
    <Box
      sx={{
        width: "280px",
        height: "100vh",
        background: "linear-gradient(180deg, #020617, #0f172a)",
        color: "#fff",
        borderRight: "1px solid #1e293b",
      }}
    >
      {/* HEADER */}
      <Box sx={{ p: 2, borderBottom: "1px solid #1e293b" }}>
        <Typography variant="h6" fontWeight="bold">
          🤝 Collaboration
        </Typography>
      </Box>

      {/* MAIN OPTIONS */}
      <List sx={{ mt: 1 }}>
        {mainItems.map((item) => (
          <ListItemButton
            key={item.name}
            onClick={() => handleClick(item.name)}
            sx={{
              mx: 1,
              mb: 1,
              borderRadius: "10px",
              transition: "0.2s",
              backgroundColor: active === item.name ? "#1e3a8a" : "transparent",
              "&:hover": { backgroundColor: "#1e40af" },
            }}
          >
            <ListItemIcon sx={{ color: "#fff", minWidth: "40px" }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.name}
              primaryTypographyProps={{
                fontWeight: active === item.name ? "bold" : "normal",
                fontSize: "15px",
              }}
            />
          </ListItemButton>
        ))}
      </List>

      <Divider sx={{ background: "#1e293b", my: 1 }} />

      {/* CHANNELS */}
      <Typography sx={{ pl: 2, pt: 1, pb: 1, color: "#94a3b8" }}>
        CHANNELS
      </Typography>

      <List>
        {channels.map((item) => (
          <ListItemButton
            key={item.name}
            onClick={() => handleClick(item.name)}
            sx={{
              mx: 1,
              mb: 1,
              borderRadius: "10px",
              transition: "0.2s",
              backgroundColor:
                active === item.name ? "#125e96" : "transparent",
              "&:hover": { backgroundColor: "#164e63" },
            }}
          >
            <ListItemIcon sx={{ color: "#fff", minWidth: "40px" }}>
              {item.icon}
            </ListItemIcon>

            <ListItemText
              primary={item.name}
              primaryTypographyProps={{
                fontWeight: active === item.name ? "bold" : "normal",
              }}
            />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
}
