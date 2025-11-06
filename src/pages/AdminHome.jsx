import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AdminHome = () => {
  const [subjects, setSubjects] = useState([]);
  const [newSubject, setNewSubject] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const savedSubjects = JSON.parse(localStorage.getItem("subjects")) || [];
    setSubjects(savedSubjects);
  }, []);

  const addSubject = () => {
    if (newSubject.trim() === "") return;
    const updated = [...subjects, newSubject];
    setSubjects(updated);
    localStorage.setItem("subjects", JSON.stringify(updated));
    setNewSubject("");
  };

  const removeSubject = (subject) => {
    const updated = subjects.filter((s) => s !== subject);
    setSubjects(updated);
    localStorage.setItem("subjects", JSON.stringify(updated));
  };

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="container py-5">
      <div className="card shadow-lg border-0 p-4">
        <h2 className="text-center text-primary mb-4">Admin Dashboard</h2>

        <div className="row mb-4 align-items-center">
          <div className="col-md-8">
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="Enter new subject"
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
            />
          </div>
          <div className="col-md-4 text-md-start mt-3 mt-md-0">
            <button
              className="btn btn-success btn-lg w-100"
              onClick={addSubject}
              disabled={!newSubject.trim()}
            >
              Add Subject
            </button>
          </div>
        </div>

        <h5 className="text-secondary mb-3">Subjects List:</h5>
        {subjects.length === 0 ? (
          <p className="text-muted text-center">No subjects added yet.</p>
        ) : (
          <ul className="list-group">
            {subjects.map((subject, index) => (
              <li
                key={index}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <span>{subject}</span>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => removeSubject(subject)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="text-center mt-4">
          <button
            className="btn btn-outline-secondary btn-lg"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminHome;
