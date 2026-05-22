import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import patient1 from "../assets/patient1.png";
import patient2 from "../assets/patient2.png";
import patient3 from "../assets/patient3.png";

const EditPatient = () => {
  const { email } = useParams();
  const decodedEmail = decodeURIComponent(email || "");
  const navigate = useNavigate();

  const patientImages = {
    "mishaal@gmail.com": patient1,
    "areesha@gmail.com": patient2,
    "maryam@gmail.com": patient3,
  };

  const [patient, setPatient] = useState(null);

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const found = users.find((u) => u.email === decodedEmail);

    if (!found) {
      alert("Patient not found.");
      navigate("/AdminDashboard");
      return;
    }

    found.profilePic =
      found.profilePic || patientImages[decodedEmail] || patient1;

    setPatient(found);
  }, [decodedEmail, navigate]);

  const updateField = (e) => {
    setPatient({ ...patient, [e.target.name]: e.target.value });
  };

  const updateImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setPatient({ ...patient, profilePic: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const saveChanges = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const updated = users.map((u) =>
      u.email === decodedEmail ? patient : u
    );

    localStorage.setItem("users", JSON.stringify(updated));

 
    const currentUser = JSON.parse(localStorage.getItem("user"));
    if (currentUser && currentUser.email === decodedEmail) {
      localStorage.setItem("user", JSON.stringify(patient));
    }

    alert("Patient updated successfully!");
    navigate("/AdminDashboard");
  };

  if (!patient)
    return <h2 className="text-center mt-10">Loading...</h2>;

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex justify-center">
      <div className="bg-white shadow rounded-lg w-full max-w-3xl p-6">
        <h1 className="text-2xl font-bold mb-6">Edit Patient</h1>

       
        <div className="flex flex-col items-center mb-4">
          <img
            src={patient.profilePic}
            className="w-28 h-28 rounded-full object-cover border"
            alt="patient"
          />

          <label className="mt-3 cursor-pointer bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700">
            Change Image
            <input
              type="file"
              accept="image/*"
              onChange={updateImage}
              className="hidden"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="text-sm font-semibold">Name</label>
            <input
              name="name"
              value={patient.name}
              onChange={updateField}
              className="w-full p-2 border rounded-lg mt-1"
            />
          </div>

          <div>
            <label className="text-sm font-semibold">Phone</label>
            <input
              name="phone"
              value={patient.phone}
              onChange={updateField}
              className="w-full p-2 border rounded-lg mt-1"
            />
          </div>

          <div>
            <label className="text-sm font-semibold">DOB</label>
            <input
              type="date"
              name="dob"
              value={patient.dob}
              onChange={updateField}
              className="w-full p-2 border rounded-lg mt-1"
            />
          </div>

          <div>
            <label className="text-sm font-semibold">Email (read-only)</label>
            <input
              value={patient.email}
              readOnly
              className="w-full p-2 border rounded-lg mt-1 bg-gray-200"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-semibold">Address</label>
            <input
              name="address"
              value={patient.address || ""}
              onChange={updateField}
              className="w-full p-2 border rounded-lg mt-1"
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
            onClick={saveChanges}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditPatient;
