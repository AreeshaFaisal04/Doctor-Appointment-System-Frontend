import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const DoctorDashboard = () => {
  const navigate = useNavigate();
  const { id: routeId } = useParams();

  const [doctor, setDoctor] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [editMode, setEditMode] = useState(false);

  const [form, setForm] = useState({});
  const [passwords, setPasswords] = useState({
    oldPassword: "",
    newPassword: "",
  });

  useEffect(() => {
    const loggedDoctor = JSON.parse(localStorage.getItem("doctor"));

    if (!loggedDoctor) {
      navigate("/doctor-login");
      return;
    }

    if (routeId && String(routeId) !== String(loggedDoctor._id)) {
      navigate(`/doctor-dashboard/${loggedDoctor._id}`);
      return;
    }

    setDoctor(loggedDoctor);
    setForm(loggedDoctor);

    const storedPatients = JSON.parse(localStorage.getItem("users")) || [];
    setPatients(storedPatients);

    const allAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];
    const myAppointments = allAppointments.filter(
      (a) => String(a.docId) === String(loggedDoctor._id)
    );
    setAppointments(myAppointments);
  }, [routeId, navigate]);

 
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm({ ...form, image: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const saveProfile = () => {
    const updatedDoctor = { ...form };

   
    localStorage.setItem("doctor", JSON.stringify(updatedDoctor));

  
    let all = JSON.parse(localStorage.getItem("doctors")) || [];
    all = all.map((d) =>
      String(d._id) === String(updatedDoctor._id) ? updatedDoctor : d
    );
    localStorage.setItem("doctors", JSON.stringify(all));

    let allAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];
    allAppointments = allAppointments.map((appt) =>
      String(appt.docId) === String(updatedDoctor._id)
        ? {
            ...appt,
            doctorName: updatedDoctor.name,
            doctorImage: updatedDoctor.image,
          }
        : appt
    );
    localStorage.setItem("appointments", JSON.stringify(allAppointments));

    setAppointments(
      allAppointments.filter((a) => String(a.docId) === String(updatedDoctor._id))
    );

    setDoctor(updatedDoctor);
    setEditMode(false);
    alert("Profile updated successfully.");
  };

 
  const updatePassword = () => {
    if (passwords.oldPassword !== doctor.password) {
      alert("Old password is incorrect.");
      return;
    }

    if (!passwords.newPassword.trim()) {
      alert("New password cannot be empty.");
      return;
    }

    const updatedDoctor = { ...doctor, password: passwords.newPassword };

    localStorage.setItem("doctor", JSON.stringify(updatedDoctor));

    let all = JSON.parse(localStorage.getItem("doctors")) || [];
    all = all.map((d) =>
      String(d._id) === String(updatedDoctor._id) ? updatedDoctor : d
    );
    localStorage.setItem("doctors", JSON.stringify(all));

    setDoctor(updatedDoctor);
    setPasswords({ oldPassword: "", newPassword: "" });

    alert("Password updated successfully.");
  };


  const updateStatus = (appointmentId, newStatus) => {
    const all =
      JSON.parse(localStorage.getItem("appointments")) || [];

    const updated = all.map((appt) =>
      appt.id === appointmentId ? { ...appt, status: newStatus } : appt
    );

    localStorage.setItem("appointments", JSON.stringify(updated));

    setAppointments(
      updated.filter((a) => String(a.docId) === String(doctor._id))
    );
  };


  const handleLogout = () => {
    localStorage.removeItem("doctor");
    navigate("/");
    window.location.reload();
  };

  if (!doctor) return null;

  return (
    <div className="p-6 max-w-5xl mx-auto">

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <img
            src={doctor.image}
            className="w-16 h-16 rounded-full object-cover"
            alt=""
          />

          <div>
            <h1 className="text-2xl font-semibold">{doctor.name}</h1>
            <p className="text-sm text-gray-600">{doctor.speciality}</p>
            <p className="text-sm text-gray-500">{doctor.email}</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-600 text-white rounded"
        >
          Logout
        </button>
      </div>

    
      <div className="mb-10 border rounded-lg p-5 bg-white shadow">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">My Profile</h2>

          <button
            onClick={() => setEditMode(!editMode)}
            className="px-3 py-1 bg-indigo-600 text-white rounded"
          >
            {editMode ? "Cancel" : "Edit Profile"}
          </button>
        </div>

        {editMode ? (
          <div className="mt-4 space-y-3">
            <div>
              <p className="font-medium mb-1">Profile Picture</p>
              <img
                src={form.image}
                className="w-24 h-24 rounded-full object-cover mb-2"
                alt=""
              />
              <input type="file" accept="image/*" onChange={handleImageUpload} />
            </div>

          
            <input
              className="w-full border p-2 rounded"
              value={form.name || ""}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Name"
            />

          
            <input
              className="w-full border p-2 rounded"
              value={form.email || ""}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Email"
            />

          
            <div>
              <label className="text-sm font-semibold text-gray-700">Speciality</label>
              <select
                value={form.speciality || ""}
                onChange={(e) => setForm({ ...form, speciality: e.target.value })}
                className="w-full mt-1 p-2 border rounded bg-white"
              >
                <option value="">Select Speciality</option>
                <option value="General physician">General Physician</option>
                <option value="Gynecologist">Gynecologist</option>
                <option value="Dermatologist">Dermatologist</option>
                <option value="Pediatrician">Pediatrician</option>
                <option value="Neurologist">Neurologist</option>
                <option value="Gastroenterologist">Gastroenterologist</option>
              </select>
            </div>

      
            <input
              className="w-full border p-2 rounded"
              value={form.degree || ""}
              onChange={(e) => setForm({ ...form, degree: e.target.value })}
              placeholder="Degree"
            />

          
            <input
              className="w-full border p-2 rounded"
              value={form.experience || ""}
              onChange={(e) => setForm({ ...form, experience: e.target.value })}
              placeholder="Experience"
            />

            <input
              className="w-full border p-2 rounded"
              value={form.fees}
              onChange={(e) =>
                setForm({ ...form, fees: Number(e.target.value) })
              }
              placeholder="Fees"
            />

        
            <textarea
              className="w-full border p-2 rounded"
              value={form.about}
              onChange={(e) => setForm({ ...form, about: e.target.value })}
              placeholder="About"
              rows="3"
            />

            <button
              onClick={saveProfile}
              className="px-4 py-2 bg-green-600 text-white rounded"
            >
              Save Changes
            </button>
          </div>
        ) : (
          <div className="mt-4 text-sm text-gray-700 space-y-1">
            <p>
              <b>Name:</b> {doctor.name}
            </p>
            <p>
              <b>Email:</b> {doctor.email}
            </p>
            <p>
              <b>Speciality:</b> {doctor.speciality}
            </p>
            <p>
              <b>Degree:</b> {doctor.degree}
            </p>
            <p>
              <b>Experience:</b> {doctor.experience}
            </p>
            <p>
              <b>Fees:</b> ${doctor.fees}
            </p>
            <p>
              <b>About:</b> {doctor.about}
            </p>
          </div>
        )}
      </div>

 
      <div className="mb-10 border rounded-lg p-5 bg-white shadow">
        <h2 className="text-lg font-semibold mb-3">Change Password</h2>

        <input
          type="password"
          className="w-full border p-2 rounded mb-2"
          placeholder="Old Password"
          value={passwords.oldPassword}
          onChange={(e) =>
            setPasswords({ ...passwords, oldPassword: e.target.value })
          }
        />

        <input
          type="password"
          className="w-full border p-2 rounded mb-3"
          placeholder="New Password"
          value={passwords.newPassword}
          onChange={(e) =>
            setPasswords({ ...passwords, newPassword: e.target.value })
          }
        />

        <button
          onClick={updatePassword}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Update Password
        </button>
      </div>

     
      <h2 className="text-xl font-semibold mb-4">My Appointments</h2>

      {appointments.length === 0 ? (
        <p className="text-gray-500">You have no appointments.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {appointments.map((appt) => {
            const patient = patients.find((p) => p.email === appt.userEmail);

            const dateObj = new Date(appt.datetime);
            const formattedDate = dateObj.toLocaleDateString();
            const formattedTime = dateObj.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            });

            return (
              <div
                key={appt.id}
                className="border rounded-lg p-4 shadow-sm bg-white"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={patient?.profilePic}
                    className="w-16 h-16 rounded-full object-cover"
                    alt=""
                  />

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold">{patient?.name}</p>
                        <p className="text-sm text-gray-500">
                          {patient?.phone}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-sm text-gray-600">{formattedDate}</p>
                        <p className="text-sm text-gray-600">{formattedTime}</p>
                      </div>
                    </div>

                    <p className="mt-3 text-sm text-gray-700">
                      Fee: <span className="font-medium">${appt.fees}</span>
                    </p>

                    <div className="mt-3 flex items-center gap-3">
                      {appt.status === "pending" ? (
                        <>
                          <button
                            onClick={() =>
                              updateStatus(appt.id, "completed")
                            }
                            className="px-3 py-1 bg-green-600 text-white rounded"
                          >
                            ✔ Confirm
                          </button>

                          <button
                            onClick={() =>
                              updateStatus(appt.id, "cancelled")
                            }
                            className="px-3 py-1 bg-red-600 text-white rounded"
                          >
                            ✖ Cancel
                          </button>

                          <span className="ml-auto px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-sm">
                            Pending
                          </span>
                        </>
                      ) : appt.status === "completed" ? (
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">
                          Completed
                        </span>
                      ) : (
                        <span className="px-2 py-1 bg-red-100 text-red-800 rounded text-sm">
                          Cancelled
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default DoctorDashboard;
