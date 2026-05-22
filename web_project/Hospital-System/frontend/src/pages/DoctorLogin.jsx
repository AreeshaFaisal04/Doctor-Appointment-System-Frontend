
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { doctors as defaultDoctors } from "../assets/assets";

const DoctorLogin = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("doctors")) || [];

    let mergedDoctors = [];

    if (stored.length === 0) {
   
      mergedDoctors = defaultDoctors;
    } else {

      mergedDoctors = [
        ...stored,
        ...defaultDoctors.filter(
          (def) => !stored.some((s) => s._id === def._id)
        ),
      ];
    }

    localStorage.setItem("doctors", JSON.stringify(mergedDoctors));
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();

    const allDoctors = JSON.parse(localStorage.getItem("doctors")) || [];


    const matched = allDoctors.find(
      (d) =>
        d.email?.toLowerCase() === email.toLowerCase() &&
        d.password === password
    );

    if (!matched) {
      alert("Invalid email or password");
      return;
    }

  
    localStorage.setItem("doctor", JSON.stringify(matched));

    alert("Doctor logged in successfully!");
    navigate(`/doctor-dashboard/${matched._id}`);
  };

  return (
    <div className="login-container flex items-center justify-center min-h-screen bg-gray-100">
      <div className="login-card bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="login-title text-2xl font-bold text-center mb-6">
          Doctor Login
        </h2>

        <form onSubmit={handleLogin} className="login-form flex flex-col gap-4">
       
          <div>
            <label className="block mb-1 font-semibold">Email</label>
            <input
              type="email"
              className="w-full p-3 border rounded-xl focus:ring focus:ring-blue-300"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

      
          <div>
            <label className="block mb-1 font-semibold">Password</label>
            <input
              type="password"
              className="w-full p-3 border rounded-xl focus:ring focus:ring-blue-300"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

     
          <button
            type="submit"
            className="login-btn w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        <p className="toggle-text text-center mt-4">
          Not a doctor?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-blue-600 underline cursor-pointer"
          >
            Login as User
          </span>
        </p>
      </div>
    </div>
  );
};

export default DoctorLogin;
