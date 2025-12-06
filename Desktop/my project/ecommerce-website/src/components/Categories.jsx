import React from "react";

const Categories = () => {
    const categories = ["Electronics", "Fashion", "Books", "Sports"];
    return (
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", margin: "20px" }}>
            {categories.map((cat, idx) => (
                <div key={idx} style={{ border: "1px solid #ccc", padding: "20px" }}>
                    {cat}
                </div>
            ))}
        </div>
    );
};

export default Categories;
