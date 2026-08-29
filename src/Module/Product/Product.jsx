import React, { useState } from "react";
import "./style.css";

const Products = () => {
  const [search, setSearch] = useState("");

  const products = [
    {
      id: 1,
      name: "MacBook Air",
      category: "Electronics",
      price: "₹89,999",
      stock: 12,
      rating: "4.8",
      image: "https://www.alphr.com/wp-content/uploads/2016/04/apple_macbook_14_copy-scaled.jpg"
    },
    {
      id: 2,
      name: "Wireless Eearphones",
      category: "Accessories",
      price: "₹2,499",
      stock: 25,
      rating: "4.5",
      image: "https://m.media-amazon.com/images/I/61wAZMw3rYL._AC_UF1000,1000_QL80_.jpg",
    },
    {
      id: 3,
      name: "Smart Watch",
      category: "Wearables",
      price: "₹3,999",
      stock: 7,
      rating: "4.6",
      image: "https://www.themodestman.com/wp-content/uploads/2023/04/Google-Pixel-Watch-3.jpg",
    },
    {
      id: 4,
      name: "Gaming Mouse",
      category: "Accessories",
      price: "₹1,299",
      stock: 3,
      rating: "4.3",
      image: "https://cdn.mos.cms.futurecdn.net/j82zJkMDynUdSkgXfe6kbT.jpg",
    },
    {
      id: 5,
      name: "Mechanical Keyboard",
      category: "Accessories",
      price: "₹2,799",
      stock: 18,
      rating: "4.7",
      image: "https://images-na.ssl-images-amazon.com/images/I/41MCsH9cqNL.jpg",
    },
    {
      id: 6,
      name: "4K Monitor",
      category: "Electronics",
      price: "₹24,999",
      stock: 5,
      rating: "4.8",
      image: "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/esupport/esupport-pages/desktop-connected-to-monitor.png",
    },
      {
      id: 7,
      name: "Smart phones",
      category: "Electronics",
      price: "₹12,799",
      stock: 10,
      rating: "4.7",
      image: "https://i.gadgets360cdn.com/products/large/samsung-galaxy-z-fold-8-samsung-db-1043x800-1784794477.jpg?downsize=*:220",
    },
      {
      id: 8,
      name: "Headphones",
      category: "Accessories",
      price: "₹8,999",
      stock: 10,
      rating: "4.6",
      image: "https://www.boat-lifestyle.com/cdn/shop/files/Artboard2_52206726-98d5-45a4-b521-f034ec83e7b6.png?v=1752729573",
    },
      {
      id: 9,
      name: "Camera",
      category: "Accessories",
      price: "₹35,799",
      stock: 10,
      rating: "4.9",
      image: "https://www.sony-asia.com/image/2ea19010a696190117f57f7a666e7230?fmt=png-alpha&wid=660&hei=660",
    },
  ];

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="products-page">

      <div className="products-header">
        <div>
          <h2>Products</h2>
          <p>Manage and monitor your products</p>
        </div>

        <button className="add-product">
          + Add Product
        </button>
      </div>

      <div className="products-tools">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select>
          <option>All Categories</option>
          <option>Electronics</option>
          <option>Accessories</option>
          <option>Wearables</option>
        </select>

        <select>
          <option>Sort By</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Rating</option>
        </select>
      </div>

      <div className="products-grid">

        {filteredProducts.map((product) => (
          <div className="product-card" key={product.id}>

            <div className="product-image">
              <img src={product.image} alt={product.name} />

              <span
                className={
                  product.stock <= 5
                    ? "stock-badge low-stock"
                    : "stock-badge"
                }
              >
                {product.stock <= 5 ? "Low Stock" : "In Stock"}
              </span>
            </div>

            <div className="product-content">

              <p className="product-category">
                {product.category}
              </p>

              <h3>{product.name}</h3>

              <div className="product-rating">
                ⭐ {product.rating}
              </div>

              <div className="product-bottom">
                <div>
                  <h3>{product.price}</h3>
                  <p>{product.stock} items left</p>
                </div>

                <button className="view-product">
                  View
                </button>
              </div>

            </div>

          </div>
        ))}

      </div>

    </main>
  );
};






export default Products;