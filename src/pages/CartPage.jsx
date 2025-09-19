import React, { useEffect, useState } from "react";
import axios from "axios";
import "./CartPage.css";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchCart = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setCartItems([]);
      setError("Please login to view your cart.");
      return;
    }

    try {
      const res = await axios.get("http://localhost:5000/api/cart/dashboard", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCartItems(res.data);
      setError("");
    } catch (err) {
      console.error("Cart fetch error:", err);
      setError(err.response?.data?.message || "Failed to fetch cart.");
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const handleDelete = async (cartItemId) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/api/cart/${cartItemId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCartItems((prev) => prev.filter((item) => item._id !== cartItemId));
    } catch (error) {
      console.error("Error deleting item:", error);
      alert("Failed to delete item");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setCartItems([]);
    navigate("/login"); // adjust based on your route
  };

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>🛒 Your Cart</h2>
        <button onClick={handleLogout} className="logout-btn">🚪 Logout</button>
      </div>

      {error && <p className="error-message">{error}</p>}

      {cartItems.length === 0 && !error ? (
        <p className="empty-message">No items in cart</p>
      ) : (
        <ul className="cart-list">
          {cartItems.map((item) => (
            <li key={item._id} className="cart-item">
              <div className="item-details">
                <h3>{item.itemName}</h3>
                <p><strong>₹{item.price}</strong></p>
                <p className="added-by">Added by: {item.username}</p>
                <p className="timestamp">{new Date(item.date).toLocaleString()}</p>
              </div>
              <button
                className="delete-btn"
                onClick={() => handleDelete(item._id)}
              >
                ❌ Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CartPage;
