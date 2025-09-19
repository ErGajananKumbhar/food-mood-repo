import React, { useEffect } from "react";
import api from "../api/axiosConfig";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Payment() {
  const { token } = useAuth();
  const { total, clear } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) navigate("/login");
  }, [token, navigate]);

  const pay = async () => {
    try {
      await api.post("/payment", { amount: total }); // POST http://localhost:8095/api/payment
      alert("Payment successful!");
      clear();
      navigate("/orders");
    } catch (e) {
      alert("Payment failed.");
      console.error(e);
    }
  };

  if (!token) return null;

  return (
    <div className="container">
      <div className="page-title">Payment</div>
      <p>Amount to pay: ₹{total.toLocaleString()}</p>
      <button className="btn" onClick={pay}>Pay Now</button>
    </div>
  );
}

export default Payment;
