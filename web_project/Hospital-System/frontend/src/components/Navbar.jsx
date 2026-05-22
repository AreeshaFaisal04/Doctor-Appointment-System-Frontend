import React, { useState, useEffect } from "react";
import { assets } from "../assets/assets";
import { NavLink, useNavigate } from "react-router-dom";

import patient1 from "../assets/patient1.png";
import patient2 from "../assets/patient2.png";
import patient3 from "../assets/patient3.png";

const Navbar = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const [user, setUser] = useState(null);

  const isAdmin = localStorage.getItem("adminLoggedIn") === "true";

  useEffect(() => {
  
    if (isAdmin) {
      setUser({
        email: "admin@gmail.com",
        profilePic: null,
        admin: true,
      });
      return;
    }

 
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
 
      if (storedUser.email === "mishaal@gmail.com") storedUser.profilePic = patient1;
      else if (storedUser.email === "areesha@gmail.com") storedUser.profilePic = patient2;
      else if (storedUser.email === "maryam@gmail.com") storedUser.profilePic = patient3;
      else storedUser.profilePic = storedUser.profilePic || assets.profile_pic;

      setUser(storedUser);
    } else {
      setUser(null);
    }
  }, [isAdmin]);

 
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("adminLoggedIn");  
    setUser(null);
    navigate("/login");
    window.location.reload();
  };

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">

     
        <img
          onClick={() => navigate("/")}
          className="w-40 cursor-pointer"
          src={assets.logo}
          alt="Logo"
        />

       
        <ul className="md:flex items-center gap-6 hidden text-[22px] font-medium text-gray-700">
          <NavLink to="/" className="hover:text-primary">Home</NavLink>
          <NavLink to="/doctors" className="hover:text-primary">Doctors</NavLink>
          <NavLink to="/about" className="hover:text-primary">About</NavLink>
          <NavLink to="/contact" className="hover:text-primary">Contact</NavLink>
        </ul>

      
        <div className="flex items-center gap-4">


          {isAdmin ? (
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded-full text-[14px]"
            >
              Logout
            </button>
          ) : (
            <>
            
              {user ? (
                <div className="relative group cursor-pointer">
                  <img
                    className="w-16 h-16 object-cover square-full border-2"
                    src={user.profilePic || assets.profile_pic}
                    alt="Profile"
                  />

              
                  <div
                    className="
                      absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg 
                      p-3 z-50 opacity-0 scale-95 pointer-events-none
                      group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto
                      transition-all duration-200
                    "
                  >
                    <p
                      onClick={() => navigate('/my-profile')}
                      className="py-1 px-2 rounded hover:bg-gray-100"
                    >
                      My Profile
                    </p>

                    <p
                      onClick={() => navigate('/my-appointments')}
                      className="py-1 px-2 rounded hover:bg-gray-100"
                    >
                      My Appointments
                    </p>

                    <p
                      onClick={handleLogout}
                      className="py-1 px-2 rounded hover:bg-gray-100 text-red-600"
                    >
                      Logout
                    </p>
                  </div>
                </div>
              ) : (
             
                <button
                  onClick={() => navigate("/login")}
                  className="
                    bg-primary text-white px-5 py-1.5 rounded-full 
                    text-[20px] font-medium shadow-sm hidden md:block
                  "
                >
                  Create Account
                </button>
              )}
            </>
          )}

        
          <img
            onClick={() => setShowMenu(true)}
            className="w-7 md:hidden cursor-pointer"
            src={assets.menu_icon}
            alt="Menu"
          />
        </div>
      </div>

     
      <div
        className={`md:hidden fixed right-0 top-0 bottom-0 bg-white shadow-xl z-50 w-[70%] p-5 transition-all duration-300 ${
          showMenu ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center mb-4">
          <img src={assets.logo} className="w-30" alt="Logo" />
          <img
            onClick={() => setShowMenu(false)}
            src={assets.cross_icon}
            className="w-7 cursor-pointer"
            alt="Close"
          />
        </div>

        <ul className="flex flex-col gap-4 text-[16px] font-medium">
          <NavLink onClick={() => setShowMenu(false)} to="/">Home</NavLink>
          <NavLink onClick={() => setShowMenu(false)} to="/doctors">Doctors</NavLink>
          <NavLink onClick={() => setShowMenu(false)} to="/about">About</NavLink>
          <NavLink onClick={() => setShowMenu(false)} to="/contact">Contact</NavLink>

          {isAdmin && (
            <p
              onClick={() => {
                setShowMenu(false);
                handleLogout();
              }}
              className="text-red-600 mt-2"
            >
              Logout
            </p>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
