import React from "react";
import "./CategoryFilter.css";

const CategoryFilter = () => {
    return (
        <div className="filter-section">
            <h4>Category</h4>

            <label><input type="checkbox" /> Men</label>
            <label><input type="checkbox" /> Women</label>
            <label><input type="checkbox" /> Kids</label>
            <label><input type="checkbox" /> Accessories</label>
        </div>
    );
};

export default CategoryFilter;
