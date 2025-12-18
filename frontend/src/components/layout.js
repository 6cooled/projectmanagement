import React from "react";
import Sidebar from "./sidebar";
import Navbar from "./navbar";
import { Box } from "@mui/material";

const Layout = ({ title, children }) => {
  return (
    <Box sx={{ display: "flex" }}>

      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <Box sx={{ flexGrow: 1 }}>

        {/* Navbar */}
        <Navbar title={title} />

        {/* Page */}
        <Box
          component="main"
          sx={{
            bgcolor: "#F1F5F9",
            mt: "64px",
            p: 3,
            minHeight: "100vh",
          }}
        >
          {children}
        </Box>

      </Box>

    </Box>
  );
};

export default Layout;
