import React, { useState } from "react";
import "./style.css";

const Inventory = () => {
  const [items, setItems] = useState([
    { id: 1, name: "Laptop", category: "Electronics", stock: 25, price: 55000 },
    { id: 2, name: "Keyboard", category: "Accessories", stock: 8, price: 1200 },
    { id: 3, name: "Mouse", category: "Accessories", stock: 3, price: 700 },
    { id: 4, name: "Monitor", category: "Electronics", stock: 15, price: 15000 },
    { id: 5, name: "Watches", category: "Accessories", stock: 10, price: 1000 },
    { id: 6, name: "Headphones", category: "Accessories", stock: 5, price: 2000 },
    { id: 7, name: "Smart Phones", category: "Electronics", stock: 15, price: 20000 },
  ]);

  const [search, setSearch] = useState("");

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="main-container inventory-page">
      <div className="inventory-header">
        <div>
          <h2>Inventory</h2>
          <p>Manage your products and stock.</p>
        </div>

        <button className="add-btn">+ Add Product</button>
      </div>

      <input
        className="search-box"
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="inventory-table">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Price</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredItems.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>{item.stock}</td>
                <td>₹{item.price}</td>
                <td>
                  <span
                    className={
                      item.stock <= 5 ? "stock low" : "stock available"
                    }
                  >
                    {item.stock <= 5 ? "Low Stock" : "Available"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default Inventory;