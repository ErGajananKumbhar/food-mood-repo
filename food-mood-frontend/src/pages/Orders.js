import React, { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Orders() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!token) navigate("/login");
  }, [token, navigate]);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/orders"); // Optional endpoint if you have it
        setOrders(res.data || []);
      } catch (e) {
        // Optional: silently ignore if endpoint not implemented
      }
    })();
  }, []);

  const downloadPdf = async () => {
    try {
      const res = await api.get("/orderPdf", { responseType: "blob" }); // GET http://localhost:8095/api/orderPdf
      const url = URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement("a");
      a.href = url;
      a.download = "orders.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (e) {
      alert("PDF download failed. Ensure backend returns application/pdf.");
      console.error(e);
    }
  };

  if (!token) return null;

  return (
    <div className="container">
      <div className="page-title">Your Orders</div>
      {orders.length === 0 ? (
        <p>No previous orders found.</p>
      ) : (
        <table className="table">
          <thead>
            <tr><th>#</th><th>Date</th><th>Total</th><th>Status</th></tr>
          </thead>
          <tbody>
            {orders.map((o, idx) => (
              <tr key={o.id || idx}>
                <td>{idx + 1}</td>
                <td>{o.date || "-"}</td>
                <td>₹{(o.total || 0).toLocaleString()}</td>
                <td>{o.status || "PAID"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div style={{ marginTop: 12 }}>
        <button className="btn" onClick={downloadPdf}>Download Orders PDF</button>
      </div>
    </div>
  );
}

export default Orders;
