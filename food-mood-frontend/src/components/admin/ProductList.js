// components/admin/ProductList.js - Updated
import React, { useEffect, useState } from "react";
import API from "../../utils/api";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await API.get("/admin/products");
      setProducts(res.data);
    } catch (err) {
      setError("Failed to fetch products: " + (err.response?.data?.message || ""));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    
    try {
      await API.delete(`/admin/products/${id}`);
      setProducts(products.filter((p) => p.id !== id));
    } catch (err) {
      setError("Failed to delete product: " + (err.response?.data?.message || ""));
      console.error(err);
    }
  };

  const searchProduct = async () => {
    if (!search) {
      fetchProducts();
      return;
    }
    setLoading(true);
    try {
      const res = await API.get(`/admin/products/search?name=${encodeURIComponent(search)}`);
      setProducts(res.data);
    } catch (err) {
      setError("Search failed: " + (err.response?.data?.message || ""));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">All Products</h2>

      {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

      {/* Search */}
      <div className="flex mb-4">
        <input
          className="border p-2 flex-grow rounded-l"
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && searchProduct()}
        />
        <button 
          className="bg-blue-600 text-white px-4 rounded-r hover:bg-blue-700"
          onClick={searchProduct}
          disabled={loading}
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {/* Loading state */}
      {loading && <div className="text-center py-4">Loading products...</div>}

      {/* Product Table */}
      {!loading && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-2">ID</th>
                <th className="border border-gray-300 p-2">Name</th>
                <th className="border border-gray-300 p-2">Price</th>
                <th className="border border-gray-300 p-2">Stock</th>
                <th className="border border-gray-300 p-2">Image</th>
                <th className="border border-gray-300 p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan="6" className="border border-gray-300 p-2 text-center">No products found</td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="border border-gray-300 p-2">{p.id}</td>
                    <td className="border border-gray-300 p-2">{p.name}</td>
                    <td className="border border-gray-300 p-2">${p.price}</td>
                    <td className="border border-gray-300 p-2">{p.stock}</td>
                    <td className="border border-gray-300 p-2">
                      {p.imageUrl && (
                        <img src={p.imageUrl} alt={p.name} className="h-10 w-10 object-cover rounded" />
                      )}
                    </td>
                    <td className="border border-gray-300 p-2">
                      <button 
                        onClick={() => deleteProduct(p.id)} 
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}