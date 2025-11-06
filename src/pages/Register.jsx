import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Register() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [photo, setPhoto] = useState(null);
  const navigate = useNavigate();

  // ✅ Convert uploaded file to Base64 (permanent)
  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!role) {
      alert("Please select a role before registering!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const existingUser = users.find((u) => u.username === username);

    if (existingUser) {
      alert("Username already exists! Please choose another.");
      return;
    }

    let photoBase64 = null;
    if (photo) {
      photoBase64 = await convertToBase64(photo);
    }

    const newUser = {
      firstName,
      lastName,
      username,
      password,
      role: role.toLowerCase(),
      photo: photoBase64, // ✅ saved permanently in localStorage
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful! You can now log in.");
    navigate("/login");
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ width: "450px", borderRadius: "15px" }}>
        <h3 className="text-center mb-4 text-success fw-bold">Create Account</h3>

        <form onSubmit={handleRegister}>
          <div className="row">
            <div className="col">
              <label className="form-label fw-semibold">First Name</label>
              <input type="text" className="form-control" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
            </div>
            <div className="col">
              <label className="form-label fw-semibold">Last Name</label>
              <input type="text" className="form-control" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
            </div>
          </div>

          <div className="mt-3">
            <label className="form-label fw-semibold">Username</label>
            <input type="text" className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>

          <div className="mt-3">
            <label className="form-label fw-semibold">Password</label>
            <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          <div className="mt-3">
            <label className="form-label fw-semibold">Role</label>
            <select className="form-select" value={role} onChange={(e) => setRole(e.target.value)} required>
              <option value="">-- Choose Role --</option>
              <option value="student">Student</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="mt-3">
            <label className="form-label fw-semibold">Profile Photo</label>
            <input type="file" className="form-control" accept="image/*" onChange={(e) => setPhoto(e.target.files[0])} />
          </div>

          <button type="submit" className="btn btn-success w-100 fw-semibold mt-4">Register</button>

          <div className="text-center mt-3">
            <p className="mb-1 text-muted">Already have an account?</p>
            <button type="button" className="btn btn-outline-primary w-100" onClick={() => navigate("/login")}>
              Back to Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
