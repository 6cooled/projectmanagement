import React from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";

const Header = ({ title }) => {
  return (
    <AppBar
      position="fixed"
      sx={{
        width: `calc(100% - 240px)`,
        ml: `240px`,
        backgroundColor: "#1E293B"
      }}
    >
      <Toolbar>
        <Typography variant="h6">{title}</Typography>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
