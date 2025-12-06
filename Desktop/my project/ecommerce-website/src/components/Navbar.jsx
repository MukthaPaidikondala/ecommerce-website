// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav style={{ padding: "15px", background: "#222", color: "#fff" }}>
            <Link to="/" style={{ marginRight: "15px", color: "#fff" }}>Home</Link>
            <Link to="/products" style={{ marginRight: "15px", color: "#fff" }}>Products</Link>
            <Link to="/product" style={{ marginRight: "15px", color: "#fff" }}>Product View</Link>
            <Link to="/cart" style={{ marginRight: "15px", color: "#fff" }}>Cart</Link>
            <Link to="/contact" style={{ marginRight: "15px", color: "#fff" }}>Contact Us</Link>
            <Link to="/search" style={{ marginRight: "15px", color: "#fff" }}>Search</Link>
        </nav>
    );
}

export default Navbar;
