import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ShoppingSection.css";
import { useNavigate } from "react-router-dom";

const ShoppingSection = () => {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/items")
      .then((res) => setItems(res.data))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  const handleAddToCart = async (item) => {
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/cart",
        {
          itemId: item._id,
          name: item.name,
          price: item.price,
          imageUrl: item.imageUrl,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("Item added to cart!");
    } catch (error) {
      console.error("Add to cart error:", error);
      alert("Failed to add to cart.");
    }
  };

  return (
    <section className="shopping-section">
      <div className="container">
        <div className="section-header">
          <h2>Featured Collection</h2>
          <p>Discover our handpicked selection of premium furniture pieces</p>
        </div>

        <div className="products-grid">
          {items.map((item) => (
            <div className="product-card" key={item._id}>
              <div className="product-image">
                <img src={item.imageUrl} alt={item.name} />
                <div className="product-overlay">
                  <button
                    className="quick-view-btn"
                    onClick={() => navigate("/catalog")}
                  >
                    Quick View
                  </button>
                </div>
              </div>
              <div className="product-info">
                <h3 className="product-name">{item.name}</h3>
                <p className="product-description">{item.description}</p>
                <div className="product-footer">
                  <span className="product-price">₹{item.price}</span>
                   {item.stock <= 3 && item.stock > 0 && (
                      <p className="hurry-msg">Hurry! Only {item.stock} left</p>
                    )}
                  <button
                    className="add-to-cart-btn"
                    onClick={() => handleAddToCart(item)}
                    disabled={item.stock <= 0}
                  >
                    {item.stock <= 0 ? "Out of Stock" : "Add to Cart"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="section-footer">
          <button
            className="view-all-btn"
            onClick={() => navigate("/catalog")}
          >
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default ShoppingSection;
