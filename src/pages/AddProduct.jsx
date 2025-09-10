import React, { useState } from "react";
import { useProducts } from "../contexts/ProductsContext";

export default function AddProduct() {
  const { addProduct } = useProducts();

  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.price || !form.category) {
      alert("Please fill in all fields");
      return;
    }

    addProduct({
      id: Date.now(),
      title: form.title,
      price: parseFloat(form.price),
      category: form.category,
    });

    // Clear form after submit
    setForm({ title: "", price: "", category: "" });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Add Product</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          placeholder="Product Name"
          value={form.title}
          onChange={handleChange}
          className="border p-2 rounded w-full"
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          className="border p-2 rounded w-full"
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          className="border p-2 rounded w-full"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}
