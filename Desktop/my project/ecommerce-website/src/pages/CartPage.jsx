// src/pages/CartPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
    const [cartItems, setCartItems] = useState([
        { id: 1, title: "Leather Backpack", price: 120, quantity: 1 },
        { id: 2, title: "Wireless Headphones", price: 80, quantity: 2 },
    ]);

    const navigate = useNavigate();

    const totalAmount = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

    return (
        <div style={{ padding: "20px" }}>
            <h2>Cart Page</h2>
            {cartItems.map(item => (
                <div key={item.id} style={{ marginBottom: "10px" }}>
                    <span>{item.title} - ${item.price} x {item.quantity}</span>
                </div>
            ))}
            <h3>Total: ${totalAmount}</h3>
            <button onClick={() => navigate("/checkout")}>Proceed to Checkout</button>
        </div>
    );
};

export default CartPage;
