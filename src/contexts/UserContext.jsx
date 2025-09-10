import React, { createContext, useContext, useState } from "react";

// 1️⃣ Create the context
const UserContext = createContext();

// 2️⃣ Create a provider component
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: "Admin",
    role: "Manager",
  });

  const updateUser = (newName) => {
    setUser((prev) => ({ ...prev, name: newName }));
  };

  return (
    <UserContext.Provider value={{ user, updateUser }}>
      {children}
    </UserContext.Provider>
  );
};

// 3️⃣ Custom hook for consuming context
export const useUser = () => {
  return useContext(UserContext);
};
