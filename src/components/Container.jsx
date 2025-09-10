import React from "react";
import { useTheme } from "../contexts/ThemeContext";

export default function Container({ children }) {
  const { theme } = useTheme();

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        theme === "light"
          ? "bg-gray-50 text-gray-900"
          : "bg-gray-900 text-gray-100"
      }`}
    >
      <div className="max-w-5xl mx-auto p-4">{children}</div>
    </div>
  );
}
