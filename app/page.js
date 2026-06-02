"use client";

import { useState } from "react";

import SearchBar from "../components/SearchBar";
import ProductTable from "../components/ProductTable";
import AddProductForm from "../components/AddProductForm";

const INITIAL_PRODUCTS = [
  { id: 1, name: "Apple", category: "Fruits", price: 1.0, inStock: true },
  { id: 2, name: "Dragonfruit", category: "Fruits", price: 3.5, inStock: true },
  { id: 3, name: "Passionfruit", category: "Fruits", price: 2.75, inStock: false },
  { id: 4, name: "Spinach", category: "Vegetables", price: 1.5, inStock: true },
  { id: 5, name: "Pumpkin", category: "Vegetables", price: 4.0, inStock: false },
  { id: 6, name: "Peas", category: "Vegetables", price: 0.99, inStock: true },
];

export default function Home() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);

  const [filterText, setFilterText] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);

  const [sortOrder, setSortOrder] = useState("default");

  const addProduct = (product) => {
    setProducts([...products, product]);
  };

  const toggleSort = () => {
    if (sortOrder === "default") {
      setSortOrder("asc");
    } else if (sortOrder === "asc") {
      setSortOrder("desc");
    } else {
      setSortOrder("default");
    }
  };

  let displayedProducts = [...products];

  if (sortOrder === "asc") {
    displayedProducts.sort((a, b) => a.price - b.price);
  }

  if (sortOrder === "desc") {
    displayedProducts.sort((a, b) => b.price - a.price);
  }

  const filteredCount = displayedProducts.filter((product) => {
    const matchesText = product.name
      .toLowerCase()
      .includes(filterText.toLowerCase());

    const matchesStock =
      !inStockOnly || product.inStock;

    return matchesText && matchesStock;
  }).length;

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Product Table</h1>

      <SearchBar
        filterText={filterText}
        inStockOnly={inStockOnly}
        onFilterTextChange={setFilterText}
        onInStockOnlyChange={setInStockOnly}
      />

      <button
        onClick={toggleSort}
        style={{ marginBottom: "1rem" }}
      >
        Sort:
        {sortOrder === "default"
          ? " Default"
          : sortOrder === "asc"
          ? " Ascending"
          : " Descending"}
      </button>

      <ProductTable
        products={displayedProducts}
        filterText={filterText}
        inStockOnly={inStockOnly}
      />

      <p>
        Showing {filteredCount} of {products.length} products
      </p>

      <AddProductForm onAddProduct={addProduct} />
    </main>
  );
}