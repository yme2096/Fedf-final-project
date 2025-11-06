import React from "react";
import { useNavigate } from "react-router-dom";
import { FiLogOut, FiBookOpen, FiCalendar } from "react-icons/fi";

function StudentHome() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg, #6EC1FF 0%, #FFCF6F 50%, #D6B4FF 100%)",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        className="p-5 shadow-lg"
        style={{
          width: "90%",
          maxWidth: "900px",
          borderRadius: "25px",
          background: "rgba(255, 255, 255, 0.3)",
          backdropFilter: "blur(15px)",
          border: "1px solid rgba(255, 255, 255, 0.4)",
          color: "#000",
        }}
      >
        {/* Header + Logout */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold">Student Dashboard</h2>
          <button
            onClick={handleLogout}
            className="btn btn-outline-danger d-flex align-items-center gap-2 fw-semibold"
            style={{ borderRadius: "10px" }}
          >
            <FiLogOut size={18} /> Logout
          </button>
        </div>

        {/* Profile Section */}
        <div className="text-center mb-4">
          <div
            className="rounded-circle shadow-sm mx-auto d-flex align-items-center justify-content-center"
            style={{
              width: "120px",
              height: "120px",
              background: "white",
              fontWeight: "600",
              border: "2px solid #6EC1FF",
              overflow: "hidden",
            }}
          >
            {user.photo ? (
              <img
                src={user.photo}
                alt="profile"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            ) : (
              "No Photo"
            )}
          </div>

          <h4 className="mt-3 fw-bold">Welcome, {user.username}</h4>
          <small className="text-dark-50">Manage your courses and timetable with ease</small>
        </div>

        {/* Buttons */}
        <div className="d-flex justify-content-center gap-4 mt-4">
          <button
            className="py-3 px-4 fw-semibold d-flex align-items-center justify-content-center gap-2"
            style={{
              width: "50%",
              borderRadius: "12px",
              border: "none",
              background: "#FFCF6F",
              transition: "0.3s",
            }}
            onClick={() => navigate("/courses")}
          >
            <FiBookOpen size={20} /> View & Select Courses
          </button>

          <button
            className="py-3 px-4 fw-semibold d-flex align-items-center justify-content-center gap-2"
            style={{
              width: "50%",
              borderRadius: "12px",
              border: "2px solid #D6B4FF",
              background: "transparent",
              color: "black",
              transition: "0.3s",
            }}
            onClick={() => navigate("/timetable")}
          >
            <FiCalendar size={20} /> Generate Timetable
          </button>
        </div>

        <footer className="text-center mt-4 text-dark-50 small">
          © 2025 Student Scheduler • Blue • Mango • Lavender
        </footer>
      </div>
    </div>
  );
}

export default StudentHome;
