// components/admin/AddProduct.js - Updated
import React, { useState } from "react";
import api from "../../api/axiosConfig";

export default function AddProduct() {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    stock: "",
    imageUrl: "",
    description: "",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    
    try {
      await api.post("/admin/products/add", product);
      setMessage("✅ Product added successfully!");
      setProduct({ name: "", price: "", stock: "", imageUrl: "", description: "" });
    } catch (error) {
      setMessage("❌ Failed to add product: " + (error.response?.data?.message || ""));
      console.error("Add product error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow">
      <h2 className="text-lg font-bold mb-4">Add Product</h2>
      {message && (
        <div className={`p-3 rounded mb-4 ${message.includes("✅") ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
          {message}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-3">
        <input className="w-full border p-2 rounded" type="text" name="name" placeholder="Name" value={product.name} onChange={handleChange} required />
        <input className="w-full border p-2 rounded" type="number" name="price" placeholder="Price" value={product.price} onChange={handleChange} required min="0" step="0.01" />
        <input className="w-full border p-2 rounded" type="number" name="stock" placeholder="Stock" value={product.stock} onChange={handleChange} required min="0" />
        <input className="w-full border p-2 rounded" type="text" name="imageUrl" placeholder="Image URL" value={product.imageUrl} onChange={handleChange} />
        <textarea className="w-full border p-2 rounded" name="description" placeholder="Description" value={product.description} onChange={handleChange} rows="4" />
        <button 
          type="submit" 
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          disabled={loading}
        >
          {loading ? "Adding..." : "Add Product"}
        </button>
      </form>
    </div>
  );
}