import React, { useState } from "react";

const Slider = () => {
    const slides = [
        "https://via.placeholder.com/800x300?text=Slide+1",
        "https://via.placeholder.com/800x300?text=Slide+2",
        "https://via.placeholder.com/800x300?text=Slide+3",
    ];
    const [current, setCurrent] = useState(0);

    return (
        <div style={{ position: "relative", width: "800px", margin: "20px auto" }}>
            <button onClick={() => setCurrent((current - 1 + slides.length) % slides.length)}>
                &lt;
            </button>
            <img src={slides[current]} alt="Slide" style={{ width: "100%" }} />
            <button onClick={() => setCurrent((current + 1) % slides.length)}>&gt;</button>
        </div>
    );
};

export default Slider;
