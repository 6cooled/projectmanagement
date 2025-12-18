import { BrowserRouter, Routes, Route } from "react-router-dom";

/* ================= PAGES ================= */
import Dashboard from "./pages/dashboard";
import Projects from "./pages/project";
import ProjectPage from "./pages/projectpage";
import BoardPage from "./pages/boardpage";
import TaskPage from "./pages/taskpage";
import Settings from "./pages/setting";
import Login from "./pages/login";
import Register from "./pages/register";
import ChatBot from "./pages/chatbot";
import Collaboration from "./pages/colboration"; // ✅ NEW
import NotificationPanel from "./pages/notification";

/* ✅ HR / CORPORATE FEATURES */
import Timesheet from "./pages/timesheet";
import Attendance from "./pages/attendence";
import Leave from "./pages/leave";

/* ================= COMPONENTS ================= */
import CodeVault from "./components/codevault/codevault";
import Layout from "./components/layout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ================= AUTH ================= */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ================= DASHBOARD ================= */}
        <Route
          path="/dashboard"
          element={
            <Layout title="Dashboard">
              <Dashboard />
            </Layout>
          }
        />

        {/* ================= PROJECTS ================= */}
        <Route
          path="/projects"
          element={
            <Layout title="Projects">
              <Projects />
            </Layout>
          }
        />

        <Route
          path="/project/:id"
          element={
            <Layout title="Project">
              <ProjectPage />
            </Layout>
          }
        />

        <Route
          path="/project/:id/board"
          element={
            <Layout title="Board">
              <BoardPage />
            </Layout>
          }
        />

        {/* ================= TASKS ================= */}
        <Route
          path="/tasks"
          element={
            <Layout title="Tasks">
              <TaskPage />
            </Layout>
          }
        />

        {/* ================= HR MODULE ================= */}
        <Route
          path="/attendance"
          element={
            <Layout title="Attendance">
              <Attendance />
            </Layout>
          }
        />

        <Route
          path="/leave"
          element={
            <Layout title="Leave & WFH Requests">
              <Leave />
            </Layout>
          }
        />

        <Route
          path="/timesheet"
          element={
            <Layout title="Timesheet">
              <Timesheet />
            </Layout>
          }
        />

        {/* ================= COLLABORATION ================= */}
        <Route
          path="/collaboration"
          element={
            <Layout title="Team Collaboration">
              <Collaboration />
            </Layout>
          }
        />

        {/* ================= CHATBOT ================= */}
        <Route
          path="/chatbot"
          element={
            <Layout title="AI Assistant">
              <ChatBot />
            </Layout>
          }
        />
        {/* ================= NOTIFICATIONS ================= */}
<Route
  path="/notifications"
  element={
    <Layout title="Notifications">
      <NotificationPanel />
    </Layout>
  }
/>


        {/* ================= DEVELOPER CODE VAULT ================= */}
        <Route
          path="/developer"
          element={
            <Layout title="Developer">
              <CodeVault />
            </Layout>
          }
        />

        {/* ================= SETTINGS ================= */}
        <Route
          path="/settings"
          element={
            <Layout title="Settings">
              <Settings />
            </Layout>
          }
        />

        {/* ================= 404 ================= */}
        <Route
          path="*"
          element={
            <h1 style={{ padding: "100px", textAlign: "center" }}>
              404 – Page Not Found
            </h1>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

