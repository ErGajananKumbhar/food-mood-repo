import React from "react";
import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";

function Cart() {
  const { items = [], remove, total = 0, clear } = useCart(); // safe defaults
  const navigate = useNavigate();

  if (!items || items.length === 0) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-2xl font-semibold mb-4">Your Cart is Empty 🛒</h2>
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={() => navigate("/products")}
        >
          Go Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-6">Your Cart</h2>

      <ul className="space-y-4">
        {items.map((item, index) => (
          <li
            key={index}
            className="flex justify-between items-center border p-4 rounded-lg shadow"
          >
            <div>
              <h3 className="text-lg font-medium">{item.name}</h3>
              <p className="text-gray-600">
                ₹{item.price} × {item.quantity}
              </p>
            </div>
            <button
              className="bg-red-500 text-white px-3 py-1 rounded"
              onClick={() => remove(item.id)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex justify-between items-center">
        <h3 className="text-xl font-semibold">Total: ₹{total}</h3>
        <div className="space-x-3">
          <button
            className="bg-gray-500 text-white px-4 py-2 rounded"
            onClick={clear}
          >
            Clear Cart
          </button>
          <Link
            to="/checkout"
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;
