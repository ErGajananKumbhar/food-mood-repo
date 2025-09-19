// // components/Navbar.js - Updated
// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { useCart } from "../context/CartContext";

// function Navbar() {
//   const { token, user, isAdmin, logout } = useAuth();
//   const { count } = useCart();
//   const navigate = useNavigate();
//   const [searchText, setSearchText] = useState("");

//   const onLogout = () => {
//     logout();
//     navigate("/");
//   };

//   const searchByName = () => {
//     if (searchText.trim()) {
//       navigate(`/?q=${encodeURIComponent(searchText)}`);
//     } else {
//       navigate("/");
//     }
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === 'Enter') {
//       searchByName();
//     }
//   };

//   return (
//     <nav className="bg-gray-800 text-white p-4">
//       <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
//         <Link to="/" className="text-xl font-bold mb-4 md:mb-0">🛒 ShopNow</Link>

//         <div className="flex items-center w-full md:w-auto mb-4 md:mb-0">
//           <input
//             placeholder="Search products..."
//             value={searchText}
//             onChange={(e) => setSearchText(e.target.value)}
//             onKeyPress={handleKeyPress}
//             className="p-2 text-black rounded-l flex-grow md:flex-grow-0 md:w-64"
//           />
//           <button
//             className="bg-blue-500 p-2 rounded-r hover:bg-blue-600"
//             onClick={searchByName}
//           >
//             Search
//           </button>
//         </div>

//         <div className="flex items-center space-x-4">
//           <Link className="hover:text-blue-300" to="/">Home</Link>
//           <Link className="hover:text-blue-300" to="/cart">
//             Cart <span className="bg-red-500 rounded-full px-2 py-1 ml-1">{count}</span>
//           </Link>
//           <Link className="hover:text-blue-300" to="/orders">Orders</Link>
          
//           {/* Show Admin link if user is admin */}
//           {isAdmin && (
//             <Link className="hover:text-blue-300" to="/admin">Admin</Link>
//           )}

//           {!token ? (
//             <>
//               <Link className="hover:text-blue-300" to="/login">Login</Link>
//               <Link className="hover:text-blue-300" to="/register">Register</Link>
//             </>
//           ) : (
//             <>
//               <span className="bg-gray-700 px-3 py-1 rounded">
//                 Hi, {user?.fname || user?.username || "User"}
//               </span>
//               <button
//                 className="hover:text-blue-300"
//                 onClick={onLogout}
//               >
//                 Logout
//               </button>
//             </>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;

// src/components/Navbar.js
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { token, user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");

  const onLogout = () => {
    logout();
    navigate("/");
  };

  const searchByName = () => {
    if (searchText.trim()) {
      navigate(`/?q=${encodeURIComponent(searchText)}`);
    } else {
      navigate("/");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      searchByName();
    }
  };

  return (
    <div className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">🛒 AG Mart</Link>

        <div className="search">
          <input
            placeholder="Search products..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button
            className="search-product"
            onClick={searchByName}
            style={{ background: "transparent", border: "none", cursor: "pointer" }}
          >
            Search
          </button>
        </div>

        <div className="nav-actions">
          <Link className="nav-link" to="/">Home</Link>
          <Link className="nav-link" to="/cart">Cart <span className="cart-badge">{count}</span></Link>
          <Link className="nav-link" to="/orders">Orders</Link>

          {!token ? (
            <>
              <Link className="nav-link" to="/login">Login</Link>
              <Link className="nav-link" to="/register">Register</Link>
            </>
          ) : (
            <>
              <span className="badge">{user?.fname ? `Hi, ${user.fname}` : "Logged in"}</span>
              <button
                className="nav-link"
                onClick={onLogout}
                style={{ background: "transparent", border: "none", cursor: "pointer" }}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;