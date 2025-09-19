import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import api from "../api/axiosConfig";
import ProductCard from "../components/ProductCard";

function Products() {
  const [loading, setLoading] = useState(true);
  const [list, setList] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const location = useLocation();

  // Extract search text from query param
  const query = new URLSearchParams(location.search).get("q") || "";

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await api.get("/products");
        if (mounted && Array.isArray(res.data)) {
          setList(res.data);
        }
      } catch (e) {
        console.error("Products API failed:", e);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (query) {
      setFiltered(
        list.filter((p) =>
          p.name.toLowerCase().includes(query.toLowerCase())
        )
      );
    } else {
      setFiltered(list);
    }
  }, [query, list]);

  if (loading) {
    return (
      <div className="container">
        <div className="page-title">Loading products…</div>
      </div>
    );
  }

  if (!filtered || filtered.length === 0) {
    return (
      <div className="container">
        <div className="page-title">No products available.</div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-title">Products</div>
      <div className="products-grid">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default Products;
