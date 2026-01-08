// A reusable input component for consistent styling
// Usage: <Input label="Name" id="name" required value={value} onChange={...} />
import React from "react";

const Input = ({
    label,
    id,
    type = "text",
    required = false,
    value,
    onChange,
    ...props
}) => (
    <div className="mb-4">
        {label && (
            <label htmlFor={id} className="block text-gray-200 text-sm mb-1">
                {label} {required && <span className="text-red-400">*</span>}
            </label>
        )}
        <input
            id={id}
            name={id}
            type={type}
            required={required}
            value={value}
            onChange={onChange}
            className="w-full px-3 py-2 rounded bg-[#182b48] border border-[#28304a] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
            {...props}
        />
    </div>
);

export default Input;
