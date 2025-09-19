import React, { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";
import { useCart } from "../context/CartContext";

function Checkout() {
  const { token } = useAuth();
  const { items, total } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) navigate("/login");
  }, [token, navigate]);

  const createOrder = async () => {
    try {
      // You may send { items } to backend
      await api.post("/checkout", { items }); // POST http://localhost:8095/api/checkout
      alert("Checkout complete. Proceed to payment.");
      navigate("/payment");
    } catch (e) {
      alert("Checkout failed.");
      console.error(e);
    }
  };

  if (!token) return null;

  return (
    <div className="container">
      <div className="page-title">Checkout</div>
      <p>Items: {items.length}</p>
      <p>Order Total: ₹{total.toLocaleString()}</p>
      <button className="btn" onClick={createOrder}>Confirm & Continue</button>
    </div>
  );
}

export default Checkout;
