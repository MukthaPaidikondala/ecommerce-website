// src/pages/CheckoutPage.jsx
import React, { useState } from "react";

const CheckoutPage = () => {
    const [form, setForm] = useState({
        name: "",
        address: "",
        city: "",
        state: "",
        zip: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Order placed successfully!");
    };

    return (
        <div className="checkout-page">
            <h2>Checkout</h2>
            <div className="checkout-container">
                <div className="order-summary">
                    <h3>Order Summary</h3>
                    <p>Product 1: $120</p>
                    <p>Product 2: $160</p>
                    <h4>Total: $280</h4>
                </div>
                <form className="shipping-form" onSubmit={handleSubmit}>
                    <h3>Shipping Information</h3>
                    <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
                    <input name="address" placeholder="Address" value={form.address} onChange={handleChange} required />
                    <input name="city" placeholder="City" value={form.city} onChange={handleChange} required />
                    <input name="state" placeholder="State" value={form.state} onChange={handleChange} required />
                    <input name="zip" placeholder="ZIP Code" value={form.zip} onChange={handleChange} required />
                    <button type="submit">Place Order</button>
                </form>
            </div>
        </div>
    );
};

export default CheckoutPage;
