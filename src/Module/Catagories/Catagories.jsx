import React, { useState } from "react";
import "./style.css";

const Categories = () => {
  const [search, setSearch] = useState("");

  const categories = [
    { id: 1, name: "Electronics", products: 45, icon: "💻" },
    { id: 2, name: "Accessories", products: 32, icon: "🎧" },
    { id: 3, name: "Clothing", products: 28, icon: "👕" },
    { id: 4, name: "Home & Kitchen", products: 20, icon: "🏠" },
    { id: 5, name: "Beauty", products: 18, icon: "💄" },
    { id: 6, name: "Sports", products: 15, icon: "⚽" },
    { id: 7, name: "Footwear", products: 19, icon: "👠" },
    { id: 8, name: "Fitness", products: 17, icon: "🏋🏻‍♀️" },
    { id: 9, name: "Decor Items", products: 35, icon: "🖼️" },
    { id: 10, name: "Books", products: 6, icon: "📓" },
    { id: 11, name: "Daily Neends", products: 76, icon: "📅" },
    { id: 11, name: "Personal Care", products: 16, icon: "🧴" },
   ];

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="main-container categories-page">

      <div className="categories-top">
        <div>
          <h2>Categories</h2>
          <p>Manage your product categories</p>
        </div>

        <button className="add-category">
          + Add Category
        </button>
      </div>

      <input
        className="category-search"
        type="text"
        placeholder="Search categories..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="category-grid">
        {filteredCategories.map((category) => (
          <div className="category-card" key={category.id}>

            <div className="category-icon">
              {category.icon}
            </div>

            <div className="category-info">
              <h3>{category.name}</h3>
              <p>{category.products} Products</p>
            </div>

            <button className="view-btn">
              View
            </button>

          </div>
        ))}
      </div>

    </main>
  );
};

export default Categories;