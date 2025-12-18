import React from "react";
import Sidebar from "../components/sidebar";
import Topbar from "../components/topbar";
import { Outlet } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ flexGrow: 1 }}>
        <Topbar />
        <div style={{ padding: "20px" }}>
          <Outlet /> 
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
