import React, { useState, useMemo } from "react";
import ProductList from "../components/ProductList";
import { useProducts } from "../contexts/ProductsContext";

export default function Dashboard() {
  const { products, deleteProduct } = useProducts();
  const [search, setSearch] = useState("");

  // Filter products by search term (case-insensitive)
  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 rounded w-full mb-4"
      />

      <ProductList products={filteredProducts} onDelete={deleteProduct} />
    </div>
  );
}
