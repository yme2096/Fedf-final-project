import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const [newCourse, setNewCourse] = useState("");

  // Load courses from localStorage on start
  useEffect(() => {
    const savedCourses = JSON.parse(localStorage.getItem("courses")) || [];
    setCourses(savedCourses);
  }, []);

  // Add new course
  const handleAddCourse = () => {
    if (!newCourse.trim()) return alert("Enter a course name!");
    const updatedCourses = [...courses, newCourse.trim()];
    setCourses(updatedCourses);
    localStorage.setItem("courses", JSON.stringify(updatedCourses));
    setNewCourse("");
  };

  // Delete course
  const handleDeleteCourse = (course) => {
    const updatedCourses = courses.filter((c) => c !== course);
    setCourses(updatedCourses);
    localStorage.setItem("courses", JSON.stringify(updatedCourses));
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4" style={{ borderRadius: "15px" }}>
        <h3 className="text-center text-primary fw-bold mb-4">
          Manage Courses
        </h3>

        <div className="input-group mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Enter new course (e.g. Data Structures)"
            value={newCourse}
            onChange={(e) => setNewCourse(e.target.value)}
          />
          <button className="btn btn-success" onClick={handleAddCourse}>
            Add Course
          </button>
        </div>

        {courses.length === 0 ? (
          <p className="text-center text-muted">No courses added yet.</p>
        ) : (
          <ul className="list-group">
            {courses.map((course, index) => (
              <li
                key={index}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                {course}
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => handleDeleteCourse(course)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
