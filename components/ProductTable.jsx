import ProductCategoryRow from "./ProductCategoryRow";
import ProductRow from "./ProductRow";

function ProductTable({ products, filterText, inStockOnly }) {
  const groups = {};

  products.forEach((product) => {
    if (
      !product.name.toLowerCase().includes(filterText.toLowerCase())
    ) return;

    if (inStockOnly && !product.inStock) return;

    if (!groups[product.category]) {
      groups[product.category] = [];
    }

    groups[product.category].push(product);
  });

  const rows = [];

  Object.entries(groups).forEach(([category, items]) => {
    rows.push(
      <ProductCategoryRow
        key={category}
        category={category}
      />
    );

    items.forEach((product) => {
      rows.push(
        <ProductRow
          key={product.id}
          product={product}
        />
      );
    });
  });

  return (
    <table style={{ borderCollapse: "collapse", width: "100%", maxWidth: "400px" }}>
      <thead>
        <tr>
          <th style={{ textAlign: "left", borderBottom: "1px solid #ccc" }}>
            Name
          </th>
          <th style={{ textAlign: "left", borderBottom: "1px solid #ccc" }}>
            Price
          </th>
        </tr>
      </thead>

      <tbody>{rows}</tbody>
    </table>
  );
}

export default ProductTable;