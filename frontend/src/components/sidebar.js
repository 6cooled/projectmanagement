import React from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Typography,
  Badge,
  Box,
  Avatar,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import FolderIcon from "@mui/icons-material/Folder";
import AssignmentIcon from "@mui/icons-material/Assignment";
import CodeIcon from "@mui/icons-material/Code";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import NotificationsIcon from "@mui/icons-material/Notifications";
import GroupWorkIcon from "@mui/icons-material/GroupWork";

/* HR MODULE ICONS */
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import AccessAlarmIcon from "@mui/icons-material/AccessAlarm";

import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const activeStyle = {
    background: "rgba(255, 255, 255, 0.12)",
    borderLeft: "4px solid #38BDF8",
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 240,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: 240,
          boxSizing: "border-box",
          background: "linear-gradient(180deg, #0F172A, #020617)",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
      {/* LOGO */}
      <Typography
        variant="h6"
        sx={{ p: 2, fontWeight: "bold", textAlign: "center" }}
      >
        TaskPro
      </Typography>

      <Divider sx={{ borderColor: "#334155" }} />

      {/* MAIN */}
      <Typography sx={{ px: 2, py: 1, fontSize: 12, color: "#94A3B8" }}>
        MAIN
      </Typography>
      <List>
        <ListItemButton component={NavLink} to="/dashboard" style={({ isActive }) => (isActive ? activeStyle : null)}>
          <ListItemIcon><DashboardIcon sx={{ color: "#fff" }} /></ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItemButton>

        <ListItemButton component={NavLink} to="/projects" style={({ isActive }) => (isActive ? activeStyle : null)}>
          <ListItemIcon><FolderIcon sx={{ color: "#fff" }} /></ListItemIcon>
          <ListItemText primary="Projects" />
        </ListItemButton>

        <ListItemButton component={NavLink} to="/tasks" style={({ isActive }) => (isActive ? activeStyle : null)}>
          <ListItemIcon><AssignmentIcon sx={{ color: "#fff" }} /></ListItemIcon>
          <ListItemText primary="Tasks" />
        </ListItemButton>
      </List>

      <Divider sx={{ borderColor: "#334155", my: 2 }} />

      {/* HR MODULE */}
      <Typography sx={{ px: 2, py: 1, fontSize: 12, color: "#94A3B8" }}>
        HR MODULE
      </Typography>
      <List>
        <ListItemButton component={NavLink} to="/attendance" style={({ isActive }) => (isActive ? activeStyle : null)}>
          <ListItemIcon><AccessTimeIcon sx={{ color: "#fff" }} /></ListItemIcon>
          <ListItemText primary="Attendance" />
        </ListItemButton>

        <ListItemButton component={NavLink} to="/leave" style={({ isActive }) => (isActive ? activeStyle : null)}>
          <ListItemIcon><EventBusyIcon sx={{ color: "#fff" }} /></ListItemIcon>
          <ListItemText primary="Leave / WFH" />
        </ListItemButton>

        <ListItemButton component={NavLink} to="/timesheet" style={({ isActive }) => (isActive ? activeStyle : null)}>
          <ListItemIcon><AccessAlarmIcon sx={{ color: "#fff" }} /></ListItemIcon>
          <ListItemText primary="Timesheet" />
        </ListItemButton>
      </List>

      <Divider sx={{ borderColor: "#334155", my: 2 }} />

      {/* OTHER MODULES */}
      <List>
        {/* 🔔 NOTIFICATIONS */}
        <ListItemButton
          component={NavLink}
          to="/notifications"
          style={({ isActive }) => (isActive ? activeStyle : null)}
        >
          <ListItemIcon>
            <Badge badgeContent={3} color="error" overlap="circular">
              <NotificationsIcon sx={{ color: "#fff" }} />
            </Badge>
          </ListItemIcon>
          <ListItemText primary="Notifications" />
        </ListItemButton>

        <ListItemButton component={NavLink} to="/chatbot" style={({ isActive }) => (isActive ? activeStyle : null)}>
          <ListItemIcon><SmartToyIcon sx={{ color: "#fff" }} /></ListItemIcon>
          <ListItemText primary="Chatbot" />
        </ListItemButton>

        <ListItemButton component={NavLink} to="/collaboration" style={({ isActive }) => (isActive ? activeStyle : null)}>
          <ListItemIcon><GroupWorkIcon sx={{ color: "#fff" }} /></ListItemIcon>
          <ListItemText primary="Collaboration" />
        </ListItemButton>

        <ListItemButton component={NavLink} to="/developer" style={({ isActive }) => (isActive ? activeStyle : null)}>
          <ListItemIcon><CodeIcon sx={{ color: "#fff" }} /></ListItemIcon>
          <ListItemText primary="Developer" />
        </ListItemButton>
      </List>

      <Divider sx={{ borderColor: "#334155", my: 2 }} />

      {/* ACCOUNT */}
      <Typography sx={{ px: 2, py: 1, fontSize: 12, color: "#94A3B8" }}>
        ACCOUNT
      </Typography>
      <List>
        <ListItemButton component={NavLink} to="/settings">
          <ListItemIcon><SettingsIcon sx={{ color: "#fff" }} /></ListItemIcon>
          <ListItemText primary="Settings" />
        </ListItemButton>

        <ListItemButton component={NavLink} to="/">
          <ListItemIcon><LogoutIcon sx={{ color: "#fff" }} /></ListItemIcon>
          <ListItemText primary="Logout" />
        </ListItemButton>
      </List>

      {/* PROFILE */}
      <Box
        sx={{
          mt: "auto",
          p: 2,
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          borderTop: "1px solid #334155",
        }}
      >
        <Avatar sx={{ bgcolor: "#38BDF8" }}>U</Avatar>
        <Box>
          <Typography fontSize={14}>User Name</Typography>
          <Typography fontSize={12} color="#94A3B8">
            Developer
          </Typography>
        </Box>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
