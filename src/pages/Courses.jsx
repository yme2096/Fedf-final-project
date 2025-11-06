import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Courses = () => {
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState([]);
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    const storedSubjects = JSON.parse(localStorage.getItem("subjects")) || [];
    setSubjects(storedSubjects);
  }, []);

  const toggleSelect = (subject) => {
    if (selected.includes(subject)) {
      setSelected(selected.filter((s) => s !== subject));
    } else {
      setSelected([...selected, subject]);
    }
  };

  const handleGenerateTimetable = () => {
    localStorage.setItem("selectedCourses", JSON.stringify(selected));
    navigate("/timetable");
  };

  const handleBack = () => navigate("/student-home");

  return (
    <div className="container py-5">
      <div className="card shadow-lg border-0 p-4">
        <h2 className="text-center text-primary mb-4">Select Your Courses</h2>

        {subjects.length === 0 ? (
          <p className="text-muted text-center">
            No courses available yet. Please contact your admin.
          </p>
        ) : (
          <div className="row">
            {subjects.map((subject, index) => (
              <div className="col-md-4 mb-3" key={index}>
                <div
                  className={`card h-100 text-center border-2 ${
                    selected.includes(subject)
                      ? "border-success bg-light"
                      : "border-secondary"
                  }`}
                  onClick={() => toggleSelect(subject)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="card-body">
                    <h5 className="card-title">{subject}</h5>
                    <p className="card-text text-muted">
                      {selected.includes(subject)
                        ? "Selected"
                        : "Click to select"}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-4">
          <button
            className="btn btn-success btn-lg me-3"
            onClick={handleGenerateTimetable}
            disabled={selected.length === 0}
          >
            Generate Timetable
          </button>
          <button className="btn btn-outline-secondary btn-lg" onClick={handleBack}>
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default Courses;
