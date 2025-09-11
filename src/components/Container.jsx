import React from "react";
import { useTheme } from "../contexts/ThemeContext";

export default function Container({ children }) {
  const { theme } = useTheme();

  return (
    <div className="container">
      <div className="max-w-5xl mx-auto p-4">{children}</div>
    </div>
  );
}
