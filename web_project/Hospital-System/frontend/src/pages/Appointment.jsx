import React, { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { assets } from '../assets/assets';
import RelatedDoctors from '../components/RelatedDoctors';

const Appointment = () => {
  const navigate = useNavigate();
  const { docId } = useParams();
  const { doctors: contextDoctors, currencySymbol } = useContext(AppContext);

  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState('');
  const [user, setUser] = useState(null);


  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) setUser(storedUser);
  }, []);

  const fetchDocInfo = () => {
    const fallback = JSON.parse(localStorage.getItem('doctors')) || [];
    const allDocs = contextDoctors.length ? contextDoctors : fallback;

    const doc = allDocs.find((d) => String(d._id) === String(docId));
    setDocInfo(doc || null);
  };

  useEffect(() => {
    fetchDocInfo();
  }, [contextDoctors, docId]);

 
  const getAvailableSlots = () => {
    const slots = [];

    for (let i = 0; i < 7; i++) {
      let date = new Date();
      date.setDate(date.getDate() + i);

      let start = new Date(date);
      let end = new Date(date);

      start.setHours(8, 0, 0, 0);   
      end.setHours(18, 0, 0, 0);    

      let daySlots = [];

      while (start < end) {
        const timeText = start.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });

        daySlots.push({
          datetime: new Date(start),
          time: timeText,
        });

        start.setMinutes(start.getMinutes() + 30);
      }

      slots.push(daySlots);
    }

    setDocSlots(slots);
  };

  useEffect(() => {
    if (docInfo) getAvailableSlots();
  }, [docInfo]);


  const bookAppointment = () => {
    if (!user) {
      alert("You must be logged in to book an appointment.");
      navigate("/login");
      return;
    }

    if (!slotTime) {
      alert("Please select a slot first!");
      return;
    }

    const slot = docSlots[slotIndex].find(s => s.time === slotTime);
    if (!slot) return alert("Invalid slot!");

    const appointment = {
      id: Date.now(),
      docId: docInfo._id,
      doctorName: docInfo.name,
      datetime: slot.datetime,
      time: slot.time,
      fees: docInfo.fees,
      userEmail: user.email,
      status: "pending",
    };

    const saved = JSON.parse(localStorage.getItem('appointments')) || [];
    saved.push(appointment);
    localStorage.setItem("appointments", JSON.stringify(saved));

    alert(`Appointment booked with ${docInfo.name} at ${slot.time}`);
    setSlotTime("");
  };

  if (!docInfo) {
    return (
      <div className="p-6 text-center text-gray-600">
        Doctor not found. It may have been removed by admin.
      </div>
    );
  }

  return (
    <div className="p-6">
   
      <div className="flex flex-col sm:flex-row gap-4">
        <img
          className="bg-primary w-full sm:max-w-72 rounded-lg"
          src={docInfo.image}
          alt=""
        />

        <div className="flex-1 border border-gray-400 rounded-lg p-8 bg-white">
          <p className="flex items-center gap-2 text-2xl font-medium text-gray-900">
            {docInfo.name}
            <img className="w-5" src={assets.verified_icon} alt="" />
          </p>

          <div className="flex items-center gap-2 text-sm mt-1 text-gray-600">
            <p>{docInfo.degree} — {docInfo.speciality}</p>
            <button className="py-0.5 px-2 border text-xs rounded-full">
              {docInfo.experience}
            </button>
          </div>

          <p className="text-sm text-gray-500 max-w-[700px] mt-3">
            {docInfo.about}
          </p>

          <p className="text-gray-500 font-medium mt-4">
            Appointment fee:
            <span className="text-gray-700"> {currencySymbol}{docInfo.fees}</span>
          </p>
        </div>
      </div>

  
      <div className="sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700">
        <p>Booking slots</p>

      
        <div className="flex gap-3 items-center w-full overflow-x-scroll mt-4">
          {docSlots.map((_, index) => {
            const date = new Date(Date.now() + index * 86400000);
            const dayName = daysOfWeek[date.getDay()];

            return (
              <div
                key={index}
                onClick={() => setSlotIndex(index)}
                className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${
                  slotIndex === index
                    ? "bg-primary text-white"
                    : "border border-gray-300"
                }`}
              >
                <p>{dayName}</p>
                <p>{date.getDate()}</p>
              </div>
            );
          })}
        </div>

    
        <div className="flex items-center gap-3 w-full overflow-x-scroll mt-4">
          {docSlots[slotIndex] &&
            docSlots[slotIndex].map((slot, i) => (
              <p
                key={i}
                onClick={() => setSlotTime(slot.time)}
                className={`text-sm px-5 py-2 rounded-full cursor-pointer ${
                  slotTime === slot.time
                    ? "bg-primary text-white"
                    : "text-gray-500 border border-gray-300"
                }`}
              >
                {slot.time.toLowerCase()}
              </p>
            ))}
        </div>

        <button
          onClick={bookAppointment}
          className="bg-primary text-white text-sm px-14 py-3 rounded-full my-6"
        >
          Book an appointment
        </button>
      </div>

      <RelatedDoctors speciality={docInfo.speciality} docId={docId} />
    </div>
  );
};

export default Appointment;
