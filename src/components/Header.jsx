import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useUser } from "../contexts/UserContext";
import { useTheme } from "../contexts/ThemeContext";
import ChangeUser from "./ChangeUser";

export default function Header() {
  const { user } = useUser();
  const { theme, toggle } = useTheme();
  const [showChange, setShowChange] = useState(false);

  return (
    <header className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-semibold">Product Dashboard</h1>
        <nav className="flex gap-2 items-center">
          <Link to="/" className="px-3 py-1 rounded hover:underline">
            Dashboard
          </Link>
          <Link to="/add" className="px-3 py-1 rounded hover:underline">
            Add Product
          </Link>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-sm">
          User: <strong>{user.name}</strong>{" "}
          <span className="text-xs text-gray-400">({user.role})</span>
        </div>
        <button
          onClick={() => setShowChange((s) => !s)}
          className="px-3 py-1 rounded border"
        >
          Change User
        </button>
        <button onClick={toggle} className="px-3 py-1 rounded border">
          Theme: {theme}
        </button>
      </div>

      {showChange && (
        <ChangeUser onClose={() => setShowChange(false)} extra={{ theme }} />
      )}
    </header>
  );
}
