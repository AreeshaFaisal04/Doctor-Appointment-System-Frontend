import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

import patient1 from "../assets/patient1.png";
import patient2 from "../assets/patient2.png";
import patient3 from "../assets/patient3.png";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const { doctors, deleteDoctor } = useContext(AppContext); 

  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);

  const patientImages = {
    "mishaal@gmail.com": patient1,
    "areesha@gmail.com": patient2,
    "maryam@gmail.com": patient3,
  };


  const savePatients = (arr) => {
    setPatients(arr);
    localStorage.setItem("users", JSON.stringify(arr));
  };

  const saveAppointments = (arr) => {
    setAppointments(arr);
    localStorage.setItem("appointments", JSON.stringify(arr));
  };


  useEffect(() => {
  
    const storedPatients = JSON.parse(localStorage.getItem("users")) || [];
    const withImages = storedPatients.map((u) => ({
      ...u,
      profilePic: patientImages[u.email] || u.profilePic || patient1,
    }));
    setPatients(withImages);

   
    const storedAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(storedAppointments);
  }, []);

 
  const deletePatient = (email) => {
    if (!window.confirm("Delete this patient?")) return;
    const updated = patients.filter((p) => p.email !== email);
    savePatients(updated);
  };


  const updateAppointmentStatus = (id, status) => {
    const all = JSON.parse(localStorage.getItem("appointments")) || [];
    const updated = all.map((a) =>
      a.id === id ? { ...a, status } : a
    );
    saveAppointments(updated);
  };

  const logoutAdmin = () => {
    localStorage.removeItem("adminLoggedIn");
    navigate("/login");
  };

  return (
    <div className="p-6 pt-30">

      <div className="flex items-center justify-between mb-6 mt-11">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>

        <button
          onClick={logoutAdmin}
          className="px-4 py-2 bg-red-600 text-white rounded shadow hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>

     
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-3">Patients</h2>
        <div className="overflow-auto border rounded">
          <table className="min-w-full table-auto border-collapse">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="p-3 w-24">Pic</th>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Phone</th>
                <th className="p-3">DOB</th>
                <th className="p-3 text-center">Edit</th>
                <th className="p-3 text-center">Delete</th>
              </tr>
            </thead>

            <tbody>
              {patients.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-4 text-center">
                    No patients found
                  </td>
                </tr>
              ) : (
                patients.map((p, i) => (
                  <tr key={i} className="border-t">
                    <td className="p-3">
                      <img
                        src={p.profilePic}
                        alt={p.name}
                        className="w-12 h-12 rounded-full object-cover mx-auto"
                      />
                    </td>
                    <td className="p-3">{p.name}</td>
                    <td className="p-3">{p.email}</td>
                    <td className="p-3">{p.phone}</td>
                    <td className="p-3">{p.dob}</td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() =>
                          navigate(`/edit-patient/${encodeURIComponent(p.email)}`)
                        }
                        className="px-3 py-1 bg-blue-600 text-white rounded"
                      >
                        Edit
                      </button>
                    </td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => deletePatient(p.email)}
                        className="px-3 py-1 bg-red-500 text-white rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

     
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-3">Doctors</h2>
        <div className="overflow-auto border rounded">
          <table className="min-w-full table-auto border-collapse">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="p-3 w-24">Pic</th>
                <th className="p-3">Name</th>
                <th className="p-3">Speciality</th>
                <th className="p-3 text-center">Edit</th>
                <th className="p-3 text-center">Delete</th>
              </tr>
            </thead>

            <tbody>
              {doctors.map((d) => (
                <tr key={d._id} className="border-t">
                  <td className="p-3 text-center">
                    <img
                      src={d.image}
                      alt={d.name}
                      className="w-12 h-12 rounded-full object-cover mx-auto"
                    />
                  </td>
                  <td className="p-3">{d.name}</td>
                  <td className="p-3">{d.speciality}</td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() =>
                        navigate(`/edit-doctor/${encodeURIComponent(d._id)}`)
                      }
                      className="px-3 py-1 bg-blue-600 text-white rounded"
                    >
                      Edit
                    </button>
                  </td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => deleteDoctor(d._id)}
                      className="px-3 py-1 bg-red-500 text-white rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              <tr className="border-t bg-green-50">
                <td colSpan={5} className="p-4 text-center">
                  <button
                    onClick={() => navigate("/add-doctor")}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
                  >
                    + Add Doctor
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>


      <section>
        <h2 className="text-xl font-semibold mb-3">Appointments</h2>
        <div className="overflow-auto border rounded">
          <table className="min-w-full table-auto border-collapse">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="p-3">Patient</th>
                <th className="p-3">Doctor</th>
                <th className="p-3">Date</th>
                <th className="p-3">Time</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {appointments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-4 text-center">
                    No appointments found
                  </td>
                </tr>
              ) : (
                appointments.map((appt) => {
                  const doc = doctors.find(
                    (d) => String(d._id) === String(appt.docId)
                  );
                  const patient = patients.find(
                    (p) => p.email === appt.userEmail
                  );

                  const dt = new Date(appt.datetime);
                  const date = dt.toLocaleDateString();
                  const time = dt.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  });

                  return (
                    <tr key={appt.id} className="border-t">
                      <td className="p-3">{patient?.name || appt.userEmail}</td>
                      <td className="p-3">{doc?.name || "-"}</td>
                      <td className="p-3">{date}</td>
                      <td className="p-3">{time}</td>

                      <td className="p-3">
                        {appt.status === "pending" && (
                          <span className="px-2 py-1 bg-yellow-200 text-yellow-800 rounded">
                            Pending
                          </span>
                        )}
                        {appt.status === "completed" && (
                          <span className="px-2 py-1 bg-green-200 text-green-800 rounded">
                            Completed
                          </span>
                        )}
                        {appt.status === "cancelled" && (
                          <span className="px-2 py-1 bg-red-200 text-red-800 rounded">
                            Cancelled
                          </span>
                        )}
                      </td>

                      <td className="p-3 text-center flex gap-3 justify-center">
                        {appt.status === "pending" ? (
                          <>
                            <button
                              onClick={() =>
                                updateAppointmentStatus(appt.id, "completed")
                              }
                              className="px-3 py-1 bg-green-600 text-white rounded"
                            >
                              ✔
                            </button>
                            <button
                              onClick={() =>
                                updateAppointmentStatus(appt.id, "cancelled")
                              }
                              className="px-3 py-1 bg-red-600 text-white rounded"
                            >
                              ✖
                            </button>
                          </>
                        ) : (
                          <span className="text-gray-400 text-sm">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
