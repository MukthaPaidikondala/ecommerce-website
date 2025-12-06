import React from "react";

const CategoryPage = () => {
    const categoryData = {
        title: "Men's Shoes",
        list: ["Running Shoes", "Sneakers", "Sports Shoes", "Casual Shoes"],
        items: [
            {
                id: 1,
                title: "Nike Revolution 6",
                img: "/img/c1.jpg",
                shortDesc: "Lightweight running shoe for everyday comfort."
            },
            {
                id: 2,
                title: "Adidas Ultraboost",
                img: "/img/c2.jpg",
                shortDesc: "High-performance shoe with premium cushioning."
            },
            {
                id: 3,
                title: "Puma Flyer Runner",
                img: "/img/c3.jpg",
                shortDesc: "Stylish and durable with soft foam."
            }
        ]
    };

    return (
        <div style={{ padding: "20px", maxWidth: "1000px", margin: "auto" }}>

            {/* Category List */}
            <h2>Categories</h2>
            <ul style={{ marginBottom: "20px" }}>
                {categoryData.list.map((cat, i) => (
                    <li key={i} style={{ fontSize: "16px", marginBottom: "5px" }}>
                        {cat}
                    </li>
                ))}
            </ul>

            {/* Title */}
            <h1 style={{ marginBottom: "20px" }}>{categoryData.title}</h1>

            {/* Items */}
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                {categoryData.items.map((item) => (
                    <div
                        key={item.id}
                        style={{
                            width: "250px",
                            padding: "15px",
                            borderRadius: "8px",
                            border: "1px solid #ddd"
                        }}
                    >
                        <img
                            src={item.img}
                            alt={item.title}
                            style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "8px" }}
                        />
                        <h3 style={{ marginTop: "10px" }}>{item.title}</h3>
                        <p style={{ fontSize: "14px", color: "#555" }}>{item.shortDesc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CategoryPage;
