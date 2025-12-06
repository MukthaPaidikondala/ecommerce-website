import React from "react";

const products = [
    {
        id: 1,
        title: "Leather Backpack",
        image: "https://images.unsplash.com/photo-1593032465173-8c9f9f7e9e8a?auto=format&fit=crop&w=400&q=80",
        description: "Stylish leather backpack for everyday use.",
        price: "$120",
        rating: 4.5,
    },
    {
        id: 2,
        title: "Wireless Headphones",
        image: "https://images.unsplash.com/photo-1580894894513-7e2aab0c23b8?auto=format&fit=crop&w=400&q=80",
        description: "High-quality wireless headphones with noise cancellation.",
        price: "$80",
        rating: 4.2,
    },
    {
        id: 3,
        title: "Smart Watch",
        image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=400&q=80",
        description: "Track your fitness and notifications on the go.",
        price: "$150",
        rating: 4.7,
    },
];

const ProductPage = () => {
    return (
        <div className="product-page">
            <h1>Products</h1>

            <div className="product-list">
                {products.map((product) => (
                    <div className="product-card" key={product.id}>
                        <img src={product.image} alt={product.title} />

                        <h3>{product.title}</h3>

                        <p>{product.description}</p>

                        <p>Price: {product.price}</p>

                        <p>Rating: ⭐ {product.rating}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductPage;
