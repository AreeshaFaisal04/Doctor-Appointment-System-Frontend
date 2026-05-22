import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";

const MyAppointments = () => {
  const { doctors, currencySymbol } = useContext(AppContext);
  const [appointments, setAppointments] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("user"));
    if (stored) setUser(stored);
  }, []);

  useEffect(() => {
    if (!user) return;
    const all = JSON.parse(localStorage.getItem("appointments")) || [];
    const mine = all.filter(a => a.userEmail === user.email);
    setAppointments(mine);
  }, [user]);

  const cancelAppointment = (id) => {
    const all = JSON.parse(localStorage.getItem("appointments")) || [];
    const updated = all.map(a => a.id === id ? { ...a, status: "cancelled" } : a);
    localStorage.setItem("appointments", JSON.stringify(updated));
    setAppointments(updated.filter(a => a.userEmail === user.email));
  };

  if (!user) return <p className="mt-12 ml-6 text-gray-500">Please login first.</p>;
  if (appointments.length === 0) return <p className="mt-12 text-center text-gray-500 ml-6">You have no booked appointments.</p>;

  return (
    <div className="mt-12">
      <p className="pb-3 font-semibold text-zinc-700 border-b mb-6 text-lg ml-6">My Appointments</p>

      <div className="flex flex-col gap-6">
        {appointments.map(appointment => {
          const doctor = doctors.find(d => String(d._id) === String(appointment.docId));
         
          if (!doctor) return null;

          const dateObj = new Date(appointment.datetime);
          const formattedDate = dateObj.toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });
          const formattedTime = dateObj.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

          return (
            <div key={appointment.id} className="flex flex-col sm:flex-row items-center sm:items-start gap-6 border-b pb-4">
              <img className="w-32 h-32 object-cover bg-indigo-50 rounded-lg sm:ml-4" src={doctor.image} alt={doctor.name} />

              <div className="flex-1 text-sm text-zinc-600 space-y-1">
                <p className="text-neutral-800 font-semibold text-base">{doctor.name}</p>
                <p>{doctor.speciality}</p>

                <p className="text-xs mt-2">
                  <span className="text-sm text-neutral-700 font-medium">Date & Time:</span> {formattedDate} | {formattedTime}
                </p>

                <p className="text-sm mt-2 font-medium">Fee: {currencySymbol}{appointment.fees}</p>

                <p className="text-sm mt-2 font-semibold">
                  Status:{" "}
                  <span className={appointment.status === "completed" ? "text-green-600" : appointment.status === "cancelled" ? "text-red-600" : "text-yellow-600"}>
                    {appointment.status}
                  </span>
                </p>
              </div>

              <div className="flex sm:flex-col gap-3 w-full sm:w-40 sm:mr-4">
                {appointment.status === "pending" && (
                  <button onClick={() => cancelAppointment(appointment.id)} className="text-sm text-stone-600 text-center w-full py-2 border rounded-md hover:bg-red-600 hover:text-white transition-all duration-300">
                    Cancel Appointment
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyAppointments;
