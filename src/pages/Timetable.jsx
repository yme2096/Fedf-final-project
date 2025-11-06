import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Timetable() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [username, setUsername] = useState("");

  useEffect(() => {
    const storedCourses = JSON.parse(localStorage.getItem("selectedCourses")) || [];
    const storedUser = JSON.parse(localStorage.getItem("loggedInUser")) || {};
    setCourses(storedCourses);
    setUsername(storedUser.username || "Student");
  }, []);

  const timeSlots = [
    "9:00 - 10:00 AM",
    "10:15 - 11:15 AM",
    "11:30 - 12:30 PM",
    "1:30 - 2:30 PM",
    "2:45 - 3:45 PM",
  ];

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  const generateSchedule = () => {
    const schedule = {};
    let index = 0;

    for (let day of days) {
      schedule[day] = [];
      for (let i = 0; i < timeSlots.length; i++) {
        if (courses.length === 0) {
          schedule[day].push("— Free Period —");
        } else {
          const subject = courses[index % courses.length];
          schedule[day].push(subject);
          index++;
        }
      }
    }

    return schedule;
  };

  const schedule = generateSchedule();

  if (courses.length === 0) {
    return (
      <div className="container text-center mt-5">
        <h3 className="text-danger">No courses selected yet!</h3>
        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate("/courses")}
        >
          Go to Courses
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="text-center mb-4">
        <h2 className="fw-bold text-primary">Weekly Timetable</h2>
        <p className="text-secondary fs-5">
          Prepared for <strong>{username}</strong>
        </p>
      </div>

      <div className="card shadow-lg p-4 border-0">
        <table className="table table-bordered text-center align-middle">
          <thead className="table-primary">
            <tr>
              <th>Day / Time</th>
              {timeSlots.map((slot, i) => (
                <th key={i}>{slot}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {days.map((day, i) => (
              <tr key={i}>
                <td className="fw-bold bg-light">{day}</td>
                {schedule[day].map((subject, j) => (
                  <td
                    key={j}
                    className={
                      subject.includes("Free")
                        ? "text-muted"
                        : "fw-semibold text-success"
                    }
                  >
                    {subject}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        <div className="text-center mt-4">
          <button
            className="btn btn-outline-primary btn-lg px-4"
            onClick={() => navigate("/courses")}
          >
            Back to Courses
          </button>
        </div>
      </div>
    </div>
  );
}
