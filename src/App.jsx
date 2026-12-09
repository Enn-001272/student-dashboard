import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import RequireRole from "./components/RequireRole";
import Splash from "./components/Splash";
import { useAuth } from "./context/AuthContext";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import TutorDashboard from "./pages/TutorDashboard";
import Courses from "./pages/Courses";
import Assignments from "./pages/Assignments";
import TutorAssignments from "./pages/TutorAssignments";
import Students from "./pages/Students";
import Timetable from "./pages/Timetable";
import Progress from "./pages/Progress";
import Settings from "./pages/Settings";

// Same address, different page depending on who is signed in
function ByRole({ student, tutor }) {
  const { user } = useAuth();
  return user.role === "tutor" ? tutor : student;
}

export default function App() {
  return (
    <Splash>
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signup-tutor" element={<Signup defaultRole="tutor" />} />

        {/* Pages that need a signed-in user */}
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<ByRole student={<Dashboard />} tutor={<TutorDashboard />} />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/assignments" element={<ByRole student={<Assignments />} tutor={<TutorAssignments />} />} />
            <Route path="/settings" element={<Settings />} />

            {/* Students only */}
            <Route element={<RequireRole role="student" />}>
              <Route path="/timetable" element={<Timetable />} />
              <Route path="/progress" element={<Progress />} />
            </Route>

            {/* Tutors only */}
            <Route element={<RequireRole role="tutor" />}>
              <Route path="/students" element={<Students />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Splash>
  );
}
