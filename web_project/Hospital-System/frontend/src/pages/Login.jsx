import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

import patient1 from "../assets/patient1.png";
import patient2 from "../assets/patient2.png";
import patient3 from "../assets/patient3.png";


const initialUsers = [
  {
    email: "mishaal@gmail.com",
    password: "123456",
    name: "Mishaal Hassan",
    gender: "Female",
    address: "23 B Johar Town",
    phone: "03001234567",
    dob: "2000-01-01",
    profilePic: patient1,
  },
  {
    email: "areesha@gmail.com",
    password: "123456",
    name: "Areesha Faisal",
    gender: "Female",
    address: "45 A Model Town",
    phone: "03007654321",
    dob: "2001-02-15",
    profilePic: patient2,
  },
  {
    email: "maryam@gmail.com",
    password: "123456",
    name: "Maryam Sana",
    gender: "Female",
    address: "12 C Gulberg",
    phone: "03009876543",
    dob: "2002-03-10",
    profilePic: patient3,
  },
];


const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "admin123";


const emptyForm = {
  name: "",
  email: "",
  password: "",
  gender: "",
  address: "",
  phone: "",
  dob: "",
  profilePic: null,
};

const Login = () => {
  const navigate = useNavigate();

  const [isSignUp, setIsSignUp] = useState(true);


  const [users, setUsers] = useState(() => {
    const stored = localStorage.getItem("users");
    return stored ? JSON.parse(stored) : initialUsers;
  });

  const [form, setForm] = useState(emptyForm);

  
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

 
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setForm({
      ...form,
      [name]: files ? files[0] : value,
    });
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    const requiredFields = [
      "name",
      "email",
      "password",
      "gender",
      "address",
      "phone",
      "dob",
      "profilePic",
    ];

    for (let field of requiredFields) {
      if (!form[field]) {
        alert("Please fill all fields");
        return;
      }
    }

    if (users.some((u) => u.email === form.email)) {
      alert("Email already exists");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      const newUser = { ...form, profilePic: reader.result };
      const updatedUsers = [...users, newUser];

      setUsers(updatedUsers);
      localStorage.setItem("users", JSON.stringify(updatedUsers));

      localStorage.setItem("user", JSON.stringify(newUser)); 
      localStorage.removeItem("admin");

      alert("Account created successfully!");
      setForm(emptyForm);
      navigate("/");
      window.location.reload();
    };

    reader.readAsDataURL(form.profilePic);
  };


  const handleLogin = (e) => {
    e.preventDefault();


    if (form.email === ADMIN_EMAIL && form.password === ADMIN_PASSWORD) {
      localStorage.setItem("admin", "true");
      localStorage.removeItem("user");

      alert("Admin logged in!");
      navigate("/AdminDashboard");
      window.location.reload();
      return;
    }

    
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    const matchedUser = storedUsers.find(
      (u) => u.email === form.email && u.password === form.password
    );

    if (!matchedUser) {
      alert("Invalid email or password.");
      return;
    }

    localStorage.setItem("user", JSON.stringify(matchedUser));
    localStorage.removeItem("admin");

    alert("Login successful!");
    setForm(emptyForm);
    navigate("/");
    window.location.reload();
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">{isSignUp ? "Create Account" : "Login"}</h2>

        <form
          onSubmit={isSignUp ? handleSubmit : handleLogin}
          className="login-form"
        >
          {isSignUp && (
            <>
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
              />

              <label>Gender</label>
              <select name="gender" value={form.gender} onChange={handleChange}>
                <option value="">Choose Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>

              <label>Address</label>
              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
              ></textarea>

              <label>Phone</label>
              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
              />

              <label>Date of Birth</label>
              <input
                type="date"
                name="dob"
                value={form.dob}
                onChange={handleChange}
              />

              <label>Profile Picture</label>
              <input
                type="file"
                accept="image/*"
                name="profilePic"
                onChange={handleChange}
              />
            </>
          )}

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />

          <button className="login-btn" type="submit">
            {isSignUp ? "Sign Up" : "Login"}
          </button>
        </form>

     
        <p className="toggle-text">
          {isSignUp ? (
            <>
              Already have an account?{" "}
              <span onClick={() => setIsSignUp(false)}>Login here</span>
            </>
          ) : (
            <>
              Don’t have an account?{" "}
              <span onClick={() => setIsSignUp(true)}>Sign Up</span>
            </>
          )}
        </p>

       
        <p className="toggle-text" style={{ marginTop: "10px" }}>
          Are you a doctor?{" "}
          <span
            onClick={() => navigate("/doctor-login")}
            style={{ color: "#007bff", cursor: "pointer" }}
          >
            Login as Doctor
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
