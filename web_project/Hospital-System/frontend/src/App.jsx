import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';


import Home from './pages/Home';
import Doctors from './pages/Doctors';
import Login from './pages/Login';
import About from './pages/About';
import Contact from './pages/Contact';
import Appointment from './pages/Appointment';
import MyAppointments from './pages/MyAppointments';
import MyProfile from './pages/MyProfile';

import AdminDashboard from './pages/AdminDashboard';
import EditPatient from './pages/EditPatient';
import EditDoctor from './pages/EditDoctor';
import AddDoctor from './pages/AddDoctor';


import DoctorLogin from './pages/DoctorLogin';
import DoctorDashboard from './pages/DoctorDashboard';

const App = () => {
  const location = useLocation();


  const hideNavbar =
    location.pathname.startsWith("/doctor-dashboard") ||
    location.pathname.startsWith("/AdminDashboard") ||
    location.pathname.startsWith("/edit-doctor") ||
    location.pathname.startsWith("/edit-patient") ||
    location.pathname.startsWith("/add-doctor");

  return (
    <div>

      {!hideNavbar && <Navbar />}

      <Routes>

     
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/doctors/:speciality" element={<Doctors />} />

        <Route path="/login" element={<Login />} />
        <Route path="/doctor-login" element={<DoctorLogin />} />

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

     
        <Route path="/appointment/:docId" element={<Appointment />} />
        <Route path="/my-appointments" element={<MyAppointments />} />
        <Route path="/my-profile" element={<MyProfile />} />

   
        <Route path="/AdminDashboard" element={<AdminDashboard />} />
        <Route path="/edit-patient/:email" element={<EditPatient />} />
        <Route path="/edit-doctor/:id" element={<EditDoctor />} />
        <Route path="/add-doctor" element={<AddDoctor />} />

    
        <Route path="/doctor-dashboard/:id" element={<DoctorDashboard />} />

      </Routes>


      <Footer />

    </div>
  );
};

export default App;
