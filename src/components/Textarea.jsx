// A reusable textarea component for consistent styling
// Usage: <Textarea label="Message" id="message" required value={value} onChange={...} />
import React from "react";

const Textarea = ({
    label,
    id,
    required = false,
    value,
    onChange,
    rows = 5,
    ...props
}) => (
    <div className="mb-4">
        {label && (
            <label htmlFor={id} className="block text-gray-200 text-sm mb-1">
                {label} {required && <span className="text-red-400">*</span>}
            </label>
        )}
        <textarea
            id={id}
            name={id}
            required={required}
            value={value}
            onChange={onChange}
            rows={rows}
            className="w-full px-3 py-2 rounded bg-[#182b48] border border-[#28304a] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
            {...props}
        />
    </div>
);

export default Textarea;
