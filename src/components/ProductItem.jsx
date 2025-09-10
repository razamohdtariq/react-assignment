import React from "react";

export default function ProductItem({ p, theme, onDelete }) {
  const bg = theme === "light" ? "bg-white" : "bg-gray-800";
  const text = theme === "light" ? "text-gray-900" : "text-gray-100";

  return (
    <div
      className={`${bg} ${text} p-4 rounded shadow-sm flex flex-col justify-between transition-transform transform hover:-translate-y-1`}
    >
      <div>
        <div className="font-medium">{p.name}</div>
        <div className="text-sm text-gray-500">{p.category}</div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="font-semibold">₹{Number(p.price).toFixed(2)}</div>
        <button
          onClick={() => onDelete(p.id)}
          className="px-2 py-1 text-sm border rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
