// context/AuthContext.js
import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [account, setAccount] = useState(null);
  const [role, setRole] = useState("None");

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      setToken(storedToken);
      // You might want to decode the token here or make a user info request
      const userInfo = JSON.parse(atob(storedToken.split('.')[1]));
      setAccount(userInfo.username); // Adjust if your token has a different structure
      setRole(userInfo.role);
    }
  }, []);

  const login = (token, userInfo) => {
    localStorage.setItem("token", token);
    setToken(token);
    setAccount(userInfo.username); // or whatever your API sends back
    setRole(userInfo.role);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setAccount(null);
    setRole("None");
  };

  return (
    <AuthContext.Provider value={{ token, account, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
