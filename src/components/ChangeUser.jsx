import React, { useState } from "react";
import { useUser } from "../contexts/UserContext";

export default function ChangeUser({ onClose, extra }) {
  const { user, changeName } = useUser();
  const [name, setName] = useState(user.name);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) changeName(name.trim());
    onClose();
  };

  return (
    <div className="fixed right-6 top-20 z-50 p-4 bg-white dark:bg-gray-800 border rounded shadow-md w-80">
      <form onSubmit={handleSubmit}>
        <div className="mb-2 text-sm text-gray-500">
          Current theme: <strong>{extra.theme}</strong>
        </div>
        <label className="block text-xs">Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 mt-1 mb-3 rounded border"
        />
        <div className="flex gap-2 justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1 rounded border"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-3 py-1 rounded bg-blue-600 text-white"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
