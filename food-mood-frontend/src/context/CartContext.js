import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axiosConfig";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export function CartProvider({ children }) {
  const { token } = useAuth();
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);

  // Fetch cart when user logs in
  useEffect(() => {
    if (!token) {
      setItems([]);
      setTotal(0);
      return;
    }
    (async () => {
      try {
        const res = await api.get("/cart");
        setItems(res.data || []);
        calcTotal(res.data || []);
      } catch (e) {
        console.error("Cart fetch failed", e);
      }
    })();
  }, [token]);

  const calcTotal = (list) => {
    const sum = list.reduce(
      (acc, it) => acc + (it.product.discountPrice ?? it.product.price) * it.qty,
      0
    );
    setTotal(sum);
  };

  const add = async (productId, qty = 1) => {
    // Optimistically update UI
    setItems(prev => {
      const exists = prev.find(it => it.product.id === productId);
      if (exists) {
        return prev.map(it => it.product.id === productId ? { ...it, qty: it.qty + qty } : it);
      } else {
        return [...prev, { product: { id: productId }, qty }];
      }
    });

    try {
      await api.post(`/cart/add?productId=${productId}&qty=${qty}`);
      const res = await api.get("/cart");
      setItems(res.data);
      calcTotal(res.data);
    } catch (e) {
      console.error("Add to cart failed", e);
      // Optionally, rollback UI if backend fails
    }
  };

  const remove = async (productId) => {
    // Optimistically remove from UI
    setItems(prev => prev.filter(it => it.product.id !== productId));

    try {
      await api.delete(`/cart/${productId}`);
      const res = await api.get("/cart");
      setItems(res.data);
      calcTotal(res.data);
    } catch (e) {
      console.error("Remove from cart failed", e);
      // Optionally, rollback UI
    }
  };

  const clear = async () => {
    setItems([]);
    setTotal(0);

    try {
      await api.delete("/cart/clear");
    } catch (e) {
      console.error("Clear cart failed", e);
    }
  };

  const count = items.reduce((acc, it) => acc + it.qty, 0);

  return (
    <CartContext.Provider value={{ items, add, remove, clear, total, count }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
