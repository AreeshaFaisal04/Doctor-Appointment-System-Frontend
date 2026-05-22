import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { specialityData } from "../assets/assets";

const AddDoctor = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    speciality: "",
    degree: "",
    experience: "",
    fees: "",
    about: "",
    image: "",
  });

  const updateField = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const saveDoctor = () => {
    if (!form.name || !form.email || !form.password || !form.speciality) {
      alert("Name, Email, Password and Speciality are required!");
      return;
    }

   
    const cleanSpeciality =
      form.speciality.trim().charAt(0).toUpperCase() +
      form.speciality.trim().slice(1).toLowerCase();

 
    let specialityImg = form.image;
    if (!specialityImg) {
      const selected = specialityData.find(
        (item) => item.speciality.toLowerCase() === cleanSpeciality.toLowerCase()
      );
      if (selected) specialityImg = selected.image;
    }

    const doctors = JSON.parse(localStorage.getItem("doctors")) || [];

    const newDoc = {
      _id: Date.now().toString(),
      ...form,
      speciality: cleanSpeciality,
      image: specialityImg,

      address: {
        line1: "",
        line2: "",
      },

      appointments: [],
    };

    doctors.push(newDoc);

   
    localStorage.setItem("doctors", JSON.stringify(doctors));

  
    const defaultList = JSON.parse(localStorage.getItem("allDoctors")) || [];
    const merged = [...defaultList, newDoc];
    localStorage.setItem("allDoctors", JSON.stringify(merged));

    alert("Doctor added successfully!");
    navigate("/AdminDashboard");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex justify-center">
      <div className="bg-white shadow rounded-lg w-full max-w-3xl p-6">
        <h1 className="text-2xl font-bold mb-6">Add New Doctor</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="text-sm font-semibold">Name</label>
            <input
              name="name"
              value={form.name}
              onChange={updateField}
              className="w-full mt-1 p-2 border rounded-lg"
            />
          </div>

          <div>
            <label className="text-sm font-semibold">Email</label>
            <input
              name="email"
              value={form.email}
              onChange={updateField}
              className="w-full mt-1 p-2 border rounded-lg"
            />
          </div>

          <div>
            <label className="text-sm font-semibold">Password</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={updateField}
              className="w-full mt-1 p-2 border rounded-lg"
            />
          </div>

          <div>
            <label className="text-sm font-semibold">Speciality</label>
            <select
              name="speciality"
              value={form.speciality}
              onChange={updateField}
              className="w-full mt-1 p-2 border rounded-lg"
            >
              <option value="">Select a speciality</option>
              {specialityData.map((item) => (
                <option key={item.speciality} value={item.speciality}>
                  {item.speciality}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold">Degree</label>
            <input
              name="degree"
              value={form.degree}
              onChange={updateField}
              className="w-full mt-1 p-2 border rounded-lg"
            />
          </div>

          <div>
            <label className="text-sm font-semibold">Experience</label>
            <input
              name="experience"
              value={form.experience}
              onChange={updateField}
              className="w-full mt-1 p-2 border rounded-lg"
            />
          </div>

          <div>
            <label className="text-sm font-semibold">Fees</label>
            <input
              name="fees"
              value={form.fees}
              onChange={updateField}
              className="w-full mt-1 p-2 border rounded-lg"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-semibold">Upload Profile Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="w-full mt-1 p-2 border rounded-lg"
            />

            {form.image && (
              <img
                src={form.image}
                alt="Preview"
                className="w-24 h-24 mt-3 rounded-full object-cover"
              />
            )}
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-semibold">About</label>
            <textarea
              name="about"
              value={form.about}
              onChange={updateField}
              className="w-full mt-1 p-2 border rounded-lg h-24"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={() => navigate("/AdminDashboard")}
            className="px-4 py-2 border rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={saveDoctor}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Add Doctor
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddDoctor;
