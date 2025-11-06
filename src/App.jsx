import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentHome from "./pages/StudentHome";
import AdminHome from "./pages/AdminHome";
import Courses from "./pages/Courses"; // (Old course page — optional)
import Timetable from "./pages/Timetable";
import AdminCourses from "./pages/AdminCourses"; // ✅ New admin course management
import SelectCourses from "./pages/SelectCourses"; // ✅ New student course selection

function App() {
  return (
    <div className="min-vh-100 bg-light text-dark">
      <Routes>
        {/* Default redirect to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Authentication pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Student pages */}
        <Route path="/student-home" element={<StudentHome />} />
        <Route path="/student/select-courses" element={<SelectCourses />} />
        <Route path="/timetable" element={<Timetable />} />

        {/* Admin pages */}
        <Route path="/admin-home" element={<AdminHome />} />
        <Route path="/admin/courses" element={<AdminCourses />} />

        {/* Old course page (optional, can remove if unused) */}
        <Route path="/courses" element={<Courses />} />

        {/* Catch-all for unknown routes */}
        <Route
          path="*"
          element={
            <div className="p-5 text-center">
              <h2 className="text-danger">404 - Page Not Found</h2>
              <p>Please check the URL and try again.</p>
            </div>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
