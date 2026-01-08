// A reusable card component for consistent card styling
// Usage: <Card>...</Card>
import React from "react";

const Card = ({ children, className = "", ...props }) => (
    <div
        className={`bg-[#0e192b] rounded-lg shadow-lg ${className}`}
        {...props}
    >
        {children}
    </div>
);

export default Card;
