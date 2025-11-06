import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function SelectCourses() {
  const [availableCourses, setAvailableCourses] = useState([]);
  const [selectedCourses, setSelectedCourses] = useState([]);

  useEffect(() => {
    const savedCourses = JSON.parse(localStorage.getItem("courses")) || [];
    setAvailableCourses(savedCourses);
  }, []);

  const handleSelect = (course) => {
    if (!selectedCourses.includes(course)) {
      setSelectedCourses([...selectedCourses, course]);
    }
  };

  const handleDeselect = (course) => {
    setSelectedCourses(selectedCourses.filter((c) => c !== course));
  };

  const handleSubmit = () => {
    localStorage.setItem("selectedCourses", JSON.stringify(selectedCourses));
    alert("Courses saved successfully!");
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-lg p-4" style={{ borderRadius: "15px" }}>
        <h3 className="text-center text-success fw-bold mb-4">
          Select Your Courses
        </h3>

        {availableCourses.length === 0 ? (
          <p className="text-center text-muted">
            No courses available. Please ask Admin to add some!
          </p>
        ) : (
          <>
            <div className="mb-3">
              <label className="form-label fw-semibold">Available Courses</label>
              <div className="d-flex flex-wrap gap-2">
                {availableCourses.map((course, index) => (
                  <button
                    key={index}
                    className={`btn ${
                      selectedCourses.includes(course)
                        ? "btn-success"
                        : "btn-outline-primary"
                    }`}
                    onClick={() =>
                      selectedCourses.includes(course)
                        ? handleDeselect(course)
                        : handleSelect(course)
                    }
                  >
                    {course}
                  </button>
                ))}
              </div>
            </div>

            <button
              className="btn btn-primary w-100 fw-semibold mt-3"
              onClick={handleSubmit}
            >
              Save Selected Courses
            </button>
          </>
        )}
      </div>
    </div>
  );
}
