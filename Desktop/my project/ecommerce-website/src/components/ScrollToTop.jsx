import React from "react";

const ScrollToTop = () => (
    <button onClick={() => window.scrollTo(0, 0)} style={{ position: "fixed", bottom: 20, right: 20 }}>
        ↑ Top
    </button>
);

export default ScrollToTop;
