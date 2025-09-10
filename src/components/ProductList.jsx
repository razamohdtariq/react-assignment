import React from "react";
import ProductItem from "./ProductItem";

const ProductList = React.memo(
  function ProductList({ products, theme, onDelete }) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {products.map((p) => (
          <ProductItem key={p.id} p={p} theme={theme} onDelete={onDelete} />
        ))}
        {products.length === 0 && (
          <div className="p-4 text-gray-500">No products found.</div>
        )}
      </div>
    );
  },
  (prev, next) =>
    prev.products === next.products && prev.theme === next.theme
);

export default ProductList;