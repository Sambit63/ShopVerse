import { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import Products from "../components/ProductCard/Products";
import Map from "../pages/Home/components/Map/Map";
import AuthContext from "../context/AuthContext";

const AllRoutes = () => {
  const { state } = useContext(AuthContext) || {};
  const isLoggedIn = state?.isAuthenticated;

  return (
    <Routes>
      <Route path="/" element={<Home />} />

      {/* Redirect away from login if already authenticated */}
      <Route
        path="/login"
        element={isLoggedIn ? <Navigate to="/" replace /> : <Login />}
      />

      {/* Category-wise Products Page */}
      <Route path="/products/:categorySlug" element={<Products />} />
      <Route path="/category/:categorySlug" element={<Products />} />
      <Route path="/map" element={<Map />} />
    </Routes>
  );
};

export default AllRoutes;
