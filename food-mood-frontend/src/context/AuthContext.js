// import React, { createContext, useContext, useState, useEffect } from "react";

// // Create context
// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [token, setToken] = useState(localStorage.getItem("token") || null);
//   const [user, setUser] = useState(
//     JSON.parse(localStorage.getItem("user")) || null
//   );

//   // ✅ Login and store token + user in localStorage
//   const login = (authResponse) => {
//     // authResponse should be { token, user }
//     setToken(authResponse.token);
//     setUser(authResponse.user);

//     localStorage.setItem("token", authResponse.token);
//     localStorage.setItem("user", JSON.stringify(authResponse.user));
//   };

//   // ✅ Logout
//   const logout = () => {
//     setToken(null);
//     setUser(null);
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//   };

//   // ✅ Restore from localStorage on page refresh
//   useEffect(() => {
//     const savedToken = localStorage.getItem("token");
//     const savedUser = localStorage.getItem("user");
//     if (savedToken && savedUser) {
//       setToken(savedToken);
//       setUser(JSON.parse(savedUser));
//     }
//   }, []);

//   return (
//     <AuthContext.Provider value={{ token, user, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// // Custom hook
// export const useAuth = () => useContext(AuthContext);

// context/AuthContext.js - Updated
// context/AuthContext.js - Updated
import React, { createContext, useContext, useState, useEffect } from "react";

// Create context
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );
  const [isAdmin, setIsAdmin] = useState(false);

  // Check if user is admin
  useEffect(() => {
    if (user && user.roles) {
      const adminCheck = Array.isArray(user.roles) 
        ? user.roles.includes("ADMIN") || user.roles.includes("ROLE_ADMIN")
        : user.roles === "ADMIN" || user.roles === "ROLE_ADMIN";
      setIsAdmin(adminCheck);
    } else {
      setIsAdmin(false);
    }
  }, [user]);

  // ✅ Login and store token + user in localStorage
  const login = (authResponse) => {
    // Handle different response structures
    const authToken = authResponse.token || authResponse.accessToken;
    const userData = authResponse.user || authResponse;
    
    setToken(authToken);
    setUser(userData);

    localStorage.setItem("token", authToken);
    localStorage.setItem("user", JSON.stringify(userData));
    
    // Check admin status safely
    let adminCheck = false;
    if (userData.roles) {
      if (Array.isArray(userData.roles)) {
        adminCheck = userData.roles.includes("ADMIN") || userData.roles.includes("ROLE_ADMIN");
      } else {
        adminCheck = userData.roles === "ADMIN" || userData.roles === "ROLE_ADMIN";
      }
    }
    setIsAdmin(adminCheck);
  };

  // ✅ Logout
  const logout = () => {
    setToken(null);
    setUser(null);
    setIsAdmin(false);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  // ✅ Restore from localStorage on page refresh
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");
    if (savedToken && savedUser) {
      setToken(savedToken);
      const userData = JSON.parse(savedUser);
      setUser(userData);
      
      // Check admin status safely
      let adminCheck = false;
      if (userData.roles) {
        if (Array.isArray(userData.roles)) {
          adminCheck = userData.roles.includes("ADMIN") || userData.roles.includes("ROLE_ADMIN");
        } else {
          adminCheck = userData.roles === "ADMIN" || userData.roles === "ROLE_ADMIN";
        }
      }
      setIsAdmin(adminCheck);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ token, user, isAdmin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => useContext(AuthContext);