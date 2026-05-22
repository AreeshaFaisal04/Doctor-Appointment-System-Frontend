import { createContext, useEffect, useState } from "react";
import { doctors as doctorsFromAssets } from "../assets/assets";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {

  const [doctors, setDoctors] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("doctors"));
    return saved || doctorsFromAssets;
  });

  const currencySymbol = "$";

  useEffect(() => {
    localStorage.setItem("doctors", JSON.stringify(doctors));
  }, [doctors]);


  const updateDoctor = (id, newData) => {
    setDoctors((prev) =>
      prev.map((doc) =>
        doc._id === id ? { ...doc, ...newData } : doc
      )
    );
  };

  const deleteDoctor = (id) => {
 
    setDoctors((prev) => prev.filter((doc) => doc._id !== id));

    let stored = JSON.parse(localStorage.getItem("doctors")) || [];
    stored = stored.filter((d) => d._id !== id);
    localStorage.setItem("doctors", JSON.stringify(stored));

  
    let deleted = JSON.parse(localStorage.getItem("deleted_doctors")) || [];
    if (!deleted.includes(id)) {
      deleted.push(id);
    }
    localStorage.setItem("deleted_doctors", JSON.stringify(deleted));
  };

  const addDoctor = (newDoctor) => {
    setDoctors((prev) => [...prev, newDoctor]);
  };

  return (
    <AppContext.Provider
      value={{
        doctors,
        updateDoctor,
        deleteDoctor,
        addDoctor,
        currencySymbol,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
