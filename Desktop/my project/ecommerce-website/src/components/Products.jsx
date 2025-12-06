import React from "react";

const Products = () => {
    const products = [
        { title: "Product 1", price: "$10" },
        { title: "Product 2", price: "$20" },
        { title: "Product 3", price: "$30" },
    ];

    return (
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", margin: "20px" }}>
            {products.map((p, idx) => (
                <div key={idx} style={{ border: "1px solid #ccc", padding: "20px" }}>
                    <h4>{p.title}</h4>
                    <p>{p.price}</p>
                </div>
            ))}
        </div>
    );
};

export default Products;
