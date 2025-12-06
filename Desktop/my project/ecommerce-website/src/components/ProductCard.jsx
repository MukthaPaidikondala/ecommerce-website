import React from "react";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
    return (
        <div className="product-card">
            <img src={product.img} alt={product.name} />
            <h4>{product.name}</h4>
            <p>{product.price}</p>
            <button>Add to Cart</button>
        </div>
    );
};

export default ProductCard;
