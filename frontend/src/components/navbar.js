import React from "react";
import { AppBar, Toolbar, Typography, Box, Avatar, IconButton } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";

const Navbar = ({ title }) => {
  return (
    <AppBar
      position="fixed"
      sx={{
        ml: "240px",
        width: `calc(100% - 240px)`,
        backgroundColor: "#1E293B",
        boxShadow: "none",
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6">{title}</Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <IconButton color="inherit">
            <NotificationsIcon />
          </IconButton>

          <Avatar sx={{ bgcolor: "#475569" }}>S</Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
