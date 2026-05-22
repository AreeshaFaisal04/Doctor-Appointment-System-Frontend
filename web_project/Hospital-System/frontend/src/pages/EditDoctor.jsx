import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doctors as defaultDoctors } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const EditDoctor = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { updateDoctor } = useContext(AppContext);

  const [doctor, setDoctor] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("doctors")) || [];
    const deleted = JSON.parse(localStorage.getItem("deleted_doctors")) || [];

    if (deleted.includes(id)) {
      alert("This doctor has been deleted.");
      navigate("/AdminDashboard");
      return;
    }

    let found = stored.find((doc) => doc._id === id);

 
    if (!found) {
      const def = defaultDoctors.find((d) => d._id === id);
      if (def) {
        localStorage.setItem("doctors", JSON.stringify([...stored, def]));
        found = def;
      }
    }

    if (!found) {
      alert("Doctor not found!");
      navigate("/AdminDashboard");
      return;
    }

    setDoctor(found);
  }, [id]);


  const updateField = (e) => {
    setDoctor({ ...doctor, [e.target.name]: e.target.value });
  };


  const saveChanges = () => {
    if (!doctor) return;

   
    updateDoctor(doctor._id, doctor);

  
    let all = JSON.parse(localStorage.getItem("allDoctors")) || [];
    if (all.some((d) => d._id === doctor._id)) {
      all = all.map((d) => (d._id === doctor._id ? doctor : d));
    } else {
      all.push(doctor);
    }
    localStorage.setItem("allDoctors", JSON.stringify(all));

  
    let stored = JSON.parse(localStorage.getItem("doctors")) || [];
    if (stored.some((d) => d._id === doctor._id)) {
      stored = stored.map((d) => (d._id === doctor._id ? doctor : d));
    } else {
      stored.push(doctor);
    }
    localStorage.setItem("doctors", JSON.stringify(stored));

    alert("Doctor updated successfully!");
    navigate("/AdminDashboard");
  };

  if (!doctor) {
    return <div className="text-center text-gray-600 mt-10">Loading…</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex justify-center">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-3xl">

        <h1 className="text-3xl font-bold text-gray-800 mb-6">Edit Doctor</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        
          <div className="md:col-span-2">
            <label className="text-sm font-semibold text-gray-700">Profile Picture</label>

            <div className="mt-2 flex items-center gap-4">
              <img
                src={doctor.image}
                alt="Doctor"
                className="w-24 h-24 rounded-full object-cover border"
              />

              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (!file) return;

                  const reader = new FileReader();
                  reader.onloadend = () => {
                    setDoctor({ ...doctor, image: reader.result });
                  };
                  reader.readAsDataURL(file);
                }}
                className="p-2 border rounded-xl"
              />
            </div>
          </div>

         
          <div>
            <label className="text-sm font-semibold text-gray-700">Name</label>
            <input
              name="name"
              value={doctor.name || ""}
              onChange={updateField}
              className="w-full mt-2 p-3 border rounded-xl"
            />
          </div>

       
          <div>
            <label className="text-sm font-semibold text-gray-700">Speciality</label>
            <select
              name="speciality"
              value={doctor.speciality || ""}
              onChange={updateField}
              className="w-full mt-2 p-3 border rounded-xl"
            >
              <option value="">Select Speciality</option>
              <option value="Dermatologist">Dermatologist</option>
              <option value="Gastroenterologist">Gastroenterologist</option>
              <option value="General_physician">General Physician</option>
              <option value="Gynecologist">Gynecologist</option>
              <option value="Neurologist">Neurologist</option>
              <option value="Pediatrician">Pediatrician</option>
            </select>
          </div>

       
          <div>
            <label className="text-sm font-semibold text-gray-700">Degree</label>
            <input
              name="degree"
              value={doctor.degree || ""}
              onChange={updateField}
              className="w-full mt-2 p-3 border rounded-xl"
            />
          </div>

         
          <div>
            <label className="text-sm font-semibold text-gray-700">Experience</label>
            <input
              name="experience"
              value={doctor.experience || ""}
              onChange={updateField}
              className="w-full mt-2 p-3 border rounded-xl"
            />
          </div>

       
          <div>
            <label className="text-sm font-semibold text-gray-700">Fees</label>
            <input
              name="fees"
              value={doctor.fees || ""}
              onChange={updateField}
              className="w-full mt-2 p-3 border rounded-xl"
            />
          </div>

        
          <div>
            <label className="text-sm font-semibold text-gray-700">Email</label>
            <input
              name="email"
              value={doctor.email || ""}
              onChange={updateField}
              className="w-full mt-2 p-3 border rounded-xl"
            />
          </div>

       
          <div className="md:col-span-2">
            <label className="text-sm font-semibold text-gray-700">About</label>
            <textarea
              name="about"
              value={doctor.about || ""}
              onChange={updateField}
              className="w-full mt-2 p-3 border rounded-xl h-32"
            />
          </div>
        </div>

        <div className="mt-8 flex justify-between items-center">
          <button
            onClick={() => navigate("/AdminDashboard")}
            className="px-5 py-2.5 border rounded-xl"
          >
            Cancel
          </button>

          <button
            onClick={saveChanges}
            className="px-6 py-2.5 bg-blue-600 text-white rounded-xl"
          >
            Save Changes
          </button>
        </div>

      </div>
    </div>
  );
};

export default EditDoctor;
