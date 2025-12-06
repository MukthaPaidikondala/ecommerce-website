import React from "react";

const ProductView = () => {
    const product = {
        title: "Nike Air Max 270",
        images: [
            "/img/shoe1.jpg",
            "/img/shoe2.jpg",
            "/img/shoe3.jpg"
        ],
        description:
            "The Nike Air Max 270 delivers lightweight cushioning and a sleek, modern look.",
        price: 12999,
        rating: 4.6,
        relatedProducts: [
            { id: 1, title: "Nike Revolution 6", img: "/img/r1.jpg" },
            { id: 2, title: "Nike ZoomX", img: "/img/r2.jpg" },
            { id: 3, title: "Nike Infinity Run", img: "/img/r3.jpg" }
        ]
    };

    return (
        <div style={{ padding: "20px", maxWidth: "900px", margin: "auto" }}>

            {/* Title */}
            <h1>{product.title}</h1>

            {/* Images */}
            <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
                {product.images.map((img, i) => (
                    <img
                        key={i}
                        src={img}
                        alt="product"
                        style={{ width: "200px", height: "200px", objectFit: "cover", borderRadius: "8px" }}
                    />
                ))}
            </div>

            {/* Description */}
            <p style={{ fontSize: "16px", marginBottom: "20px" }}>{product.description}</p>

            {/* Price */}
            <h2 style={{ marginBottom: "10px" }}>₹ {product.price}</h2>

            {/* Rating */}
            <p>⭐ {product.rating} / 5</p>

            {/* Add to Cart */}
            <button
                style={{
                    padding: "10px 20px",
                    backgroundColor: "black",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                    marginTop: "15px"
                }}
            >
                Add to Cart
            </button>

            {/* Related Products */}
            <h3 style={{ marginTop: "40px" }}>Related Products</h3>
            <div style={{ display: "flex", gap: "20px" }}>
                {product.relatedProducts.map((p) => (
                    <div key={p.id} style={{ textAlign: "center" }}>
                        <img
                            src={p.img}
                            alt={p.title}
                            style={{ width: "150px", height: "150px", borderRadius: "8px" }}
                        />
                        <p>{p.title}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductView;
