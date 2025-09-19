// // // src/App.js
// // import React from "react";
// // import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// // import Navbar from "./components/Navbar";
// // import Products from "./pages/Products";
// // import Cart from "./pages/Cart";
// // import Checkout from "./pages/Checkout";
// // import Payment from "./pages/Payment";
// // import Orders from "./pages/Orders";
// // import Login from "./pages/Login";
// // import Register from "./pages/Register";
// // import { AuthProvider, useAuth } from "./context/AuthContext";
// // import { CartProvider } from "./context/CartContext";
// // import AdminDashboard from "./components/admin/AdminDashboard";
// // import "./App.css"; // Import the CSS file

// // function PrivateRoute({ children }) {
// //   const { token } = useAuth();
// //   return token ? children : <Navigate to="/login" replace />;
// // }

// // function App() {
// //   return (
// //     <AuthProvider>
// //       <CartProvider>
// //         <Router>
// //           <Navbar />
// //           <Routes>
// //             <Route path="/" element={<Products />} />
// //             <Route path="/cart" element={<Cart />} />
// //             <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
// //             <Route path="/payment" element={<PrivateRoute><Payment /></PrivateRoute>} />
// //             <Route path="/orders" element={<PrivateRoute><Orders /></PrivateRoute>} />
// //             <Route path="/login" element={<Login />} />
// //             <Route path="/register" element={<Register />} />
// //             <Route path="/admin" element={<AdminDashboard />} />

// //             <Route path="*" element={<Navigate to="/" replace />} />
// //           </Routes>
// //         </Router>
// //       </CartProvider>
// //     </AuthProvider>
// //   );
// // }

// // export default App;


// // src/App.js
// import React from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Products from "./pages/Products";
// import Cart from "./pages/Cart";
// import Checkout from "./pages/Checkout";
// import Payment from "./pages/Payment";
// import Orders from "./pages/Orders";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import { AuthProvider, useAuth } from "./context/AuthContext";
// import { CartProvider } from "./context/CartContext";
// import AdminDashboard from "./components/admin/AdminDashboard";
// import "./App.css"; // Import the CSS file

// function PrivateRoute({ children }) {
//   const { token } = useAuth();
//   return token ? children : <Navigate to="/login" replace />;
// }

// function App() {
//   return (
//     <AuthProvider>
//       <CartProvider>
//         <Router>
//           <Navbar />
//           <Routes>
//             <Route path="/" element={<Products />} />
//             <Route path="/cart" element={<Cart />} />
//             <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
//             <Route path="/payment" element={<PrivateRoute><Payment /></PrivateRoute>} />
//             <Route path="/orders" element={<PrivateRoute><Orders /></PrivateRoute>} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/register" element={<Register />} />
//             <Route path="/admin" element={<AdminDashboard />} />

//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//         </Router>
//       </CartProvider>
//     </AuthProvider>
//   );
// }

// export default App;

// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Box } from '@mui/material'; // Import Box for layout
import Navbar from "./components/Navbar";
import Footer from "./pages/Footer"; // Import Footer
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import Orders from "./pages/Orders";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import AdminDashboard from "./components/admin/AdminDashboard";
import "./App.css";

function PrivateRoute({ children }) {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          {/* Use Box for flex layout to push footer to bottom */}
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            minHeight: '100vh' 
          }}>
            <Navbar />
            
            {/* Main content area - grows to push footer down */}
            <Box component="main" sx={{ flexGrow: 1 }}>
              <Routes>
                <Route path="/" element={<Products />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
                <Route path="/payment" element={<PrivateRoute><Payment /></PrivateRoute>} />
                <Route path="/orders" element={<PrivateRoute><Orders /></PrivateRoute>} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Box>
            
            {/* Footer - always at bottom */}
            <Footer />
          </Box>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;