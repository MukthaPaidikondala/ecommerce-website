import React from "react";
import "./PriceRangeFilter.css";

const PriceRangeFilter = () => {
    return (
        <div className="filter-section">
            <h4>Price Range</h4>

            <input type="range" min="100" max="10000" />
            <p>₹100 – ₹10000</p>
        </div>
    );
};

export default PriceRangeFilter;
