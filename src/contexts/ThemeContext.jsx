import React, { createContext, useContext, useEffect, useState } from "react";

// 1️⃣ Create the context
const ThemeContext = createContext();

// 2️⃣ Provider component
export const ThemeProvider = ({ children }) => {
  // load initial theme from localStorage or default "light"
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  // when theme changes, update <body> class + localStorage
  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  // toggle function
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// 3️⃣ Custom hook
export const useTheme = () => {
  return useContext(ThemeContext);
};
