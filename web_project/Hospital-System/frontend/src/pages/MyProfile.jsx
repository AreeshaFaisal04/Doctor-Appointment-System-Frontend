import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import patient1 from "../assets/patient1.png";
import patient2 from "../assets/patient2.png";
import patient3 from "../assets/patient3.png";

const MyProfile = () => {
  const navigate = useNavigate();

  const [isEdit, setIsEdit] = useState(false);
  const [userData, setUserData] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      navigate("/login");
      return;
    }


    const defaultImages = {
      "mishaal@gmail.com": patient1,
      "areesha@gmail.com": patient2,
      "maryam@gmail.com": patient3,
    };

    storedUser.profilePic =
      storedUser.profilePic || defaultImages[storedUser.email];

    setUserData(storedUser);
    setPreviewImage(storedUser.profilePic);
  }, [navigate]);

  if (!userData) return <p>Loading profile...</p>;

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setUserData((prev) => ({ ...prev, profilePic: reader.result }));
      setPreviewImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
   
    localStorage.setItem("user", JSON.stringify(userData));

  
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.map((u) =>
      u.email === userData.email ? userData : u
    );
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    setIsEdit(false);
    alert("Profile updated successfully!");
  };

  return (
    <div className="max-w-lg flex flex-col gap-4 text-sm mx-auto mt-10 p-4 border rounded-lg shadow-md bg-white">
      <img
        className="w-36 h-36 object-cover border-2 border-gray-300 mx-auto"
        src={previewImage}
        alt="Profile"
      />
      {isEdit && (
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="mt-2"
        />
      )}

      {isEdit ? (
        <input
          className="bg-gray-50 text-3xl font-medium mt-4 p-2 rounded"
          type="text"
          value={userData.name}
          onChange={(e) =>
            setUserData({ ...userData, name: e.target.value })
          }
        />
      ) : (
        <p className="font-medium text-3xl text-neutral-800 mt-4 text-center">
          {userData.name}
        </p>
      )}

      <hr className="bg-zinc-400 h-[1px] border-none" />

      <div>
        <p className="text-neutral-500 underline mt-3">CONTACT INFORMATION</p>
        <div className="grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700">
          <p className="font-medium">Email:</p>
          <p className="text-blue-500">{userData.email}</p>

          <p className="font-medium">Phone:</p>
          {isEdit ? (
            <input
              className="bg-gray-100 max-w-52 p-1 rounded"
              value={userData.phone || ""}
              onChange={(e) =>
                setUserData({ ...userData, phone: e.target.value })
              }
            />
          ) : (
            <p className="text-blue-400">{userData.phone || "N/A"}</p>
          )}

          <p className="font-medium">Address:</p>
          {isEdit ? (
            <textarea
              className="bg-gray-50 w-full p-2 rounded"
              value={userData.address || ""}
              onChange={(e) =>
                setUserData({ ...userData, address: e.target.value })
              }
            />
          ) : (
            <p className="text-gray-500 whitespace-pre-line">
              {userData.address || "N/A"}
            </p>
          )}
        </div>
      </div>

      <div>
        <p className="text-neutral-500 underline mt-3">BASIC INFORMATION</p>
        <div className="grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700">
          <p className="font-medium">Gender:</p>
          {isEdit ? (
            <select
              className="max-w-32 bg-gray-100 p-1 rounded"
              value={userData.gender || ""}
              onChange={(e) =>
                setUserData({ ...userData, gender: e.target.value })
              }
            >
              <option value="">Select</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          ) : (
            <p className="text-gray-400">{userData.gender || "N/A"}</p>
          )}

          <p className="font-medium">Birthday:</p>
          {isEdit ? (
            <input
              type="date"
              className="max-w-32 bg-gray-100 p-1 rounded"
              value={userData.dob || ""}
              onChange={(e) =>
                setUserData({ ...userData, dob: e.target.value })
              }
            />
          ) : (
            <p className="text-gray-400">{userData.dob || "N/A"}</p>
          )}
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        {isEdit ? (
          <button
            onClick={handleSave}
            className="border border-primary px-6 py-2 rounded-full hover:bg-primary hover:text-white"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEdit(true)}
            className="border border-primary px-6 py-2 rounded-full hover:bg-primary hover:text-white"
          >
            Edit
          </button>
        )}
      </div>
    </div>
  );
};

export default MyProfile;
