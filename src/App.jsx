import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import Assignments from "./pages/Assignments";
import Timetable from "./pages/Timetable";
import Progress from "./pages/Progress";
import Settings from "./pages/Settings";
export default function App() {
    return (<Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />}/>
        <Route path="courses" element={<Courses />}/>
        <Route path="assignments" element={<Assignments />}/>
        <Route path="timetable" element={<Timetable />}/>
        <Route path="progress" element={<Progress />}/>
        <Route path="settings" element={<Settings />}/>
        <Route path="*" element={<Dashboard />}/>
      </Route>
    </Routes>);
}
