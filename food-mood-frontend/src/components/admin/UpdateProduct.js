// components/admin/UpdateProduct.js - Updated
import React, { useState } from "react";
import API from "../../utils/api";

export default function UpdateProduct() {
  const [id, setId] = useState("");
  const [product, setProduct] = useState({ 
    name: "", 
    price: "", 
    stock: "", 
    imageUrl: "", 
    description: "" 
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(false);

  const fetchProduct = async () => {
    if (!id) {
      setMessage("❌ Please enter a product ID");
      return;
    }
    
    setFetchLoading(true);
    setMessage("");
    try {
      const res = await API.get(`/admin/products/${id}`);
      setProduct(res.data);
      setMessage("✅ Product found!");
    } catch (err) {
      setMessage("❌ Product not found: " + (err.response?.data?.message || ""));
      setProduct({ name: "", price: "", stock: "", imageUrl: "", description: "" });
      console.error(err);
    } finally {
      setFetchLoading(false);
    }
  };

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    if (!id) {
      setMessage("❌ Please enter a product ID");
      return;
    }
    
    setLoading(true);
    try {
      await API.put(`/admin/products/${id}`, product);
      setMessage("✅ Product updated successfully!");
    } catch (err) {
      setMessage("❌ Failed to update product: " + (err.response?.data?.message || ""));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow">
      <h2 className="text-lg font-bold mb-4">Update Product</h2>
      {message && (
        <div className={`p-3 rounded mb-4 ${message.includes("✅") ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
          {message}
        </div>
      )}

      <div className="flex mb-4">
        <input
          className="border p-2 flex-grow rounded-l"
          type="text"
          placeholder="Enter Product ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />
        <button 
          onClick={fetchProduct} 
          className="bg-blue-600 text-white px-4 rounded-r hover:bg-blue-700"
          disabled={fetchLoading}
        >
          {fetchLoading ? "Fetching..." : "Fetch"}
        </button>
      </div>

      {product.name && (
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input className="w-full border p-2 rounded" type="text" name="name" value={product.name} onChange={handleChange} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Price</label>
            <input className="w-full border p-2 rounded" type="number" name="price" value={product.price} onChange={handleChange} min="0" step="0.01" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Stock</label>
            <input className="w-full border p-2 rounded" type="number" name="stock" value={product.stock} onChange={handleChange} min="0" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Image URL</label>
            <input className="w-full border p-2 rounded" type="text" name="imageUrl" value={product.imageUrl} onChange={handleChange} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea className="w-full border p-2 rounded" name="description" value={product.description} onChange={handleChange} rows="4" />
          </div>
          <button 
            onClick={handleUpdate} 
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
            disabled={loading}
          >
            {loading ? "Updating..." : "Update Product"}
          </button>
        </div>
      )}
    </div>
  );
}