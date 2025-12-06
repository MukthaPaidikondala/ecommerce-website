// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Slider from "./components/Slider";
import Categories from "./components/Categories";
import Products from "./components/Products";
import Features from "./components/Features";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ProductView from "./components/ProductView"; // in components folder
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import ContactPage from "./pages/Contact";
import SearchPage from "./pages/Search";

function App() {
    return (
        <Router>
            <Navbar />
            <Routes>
                {/* Home Page */}
                <Route
                    path="/"
                    element={
                        <>
                            <Slider />
                            <Categories />
                            <Products />
                            <Features />
                            <Footer />
                            <ScrollToTop />
                        </>
                    }
                />

                {/* Other Pages */}
                <Route path="/products" element={<ProductPage />} />
                <Route path="/product/:id" element={<ProductView />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/order-confirmation/:id" element={<OrderConfirmation />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/search" element={<SearchPage />} />
            </Routes>
        </Router>
    );
}

export default App;
