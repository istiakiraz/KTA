import React from "react";

export default function Personalization({
  title,
  options,
  value = [],
  onChange,
}) {
  const allSelected = value.length === options.length;

  const handleToggle = (option) => {
    if (value.includes(option)) {
      onChange(value.filter((v) => v !== option));
    } else {
      onChange([...value, option]);
    }
  };

  return (
    <div>
      {title && (
        <label className="block font-medium text-base text-gray-800 mb-3">{title}</label>
      )}

      {/* Select All */}
      <label className="flex items-center gap-2 text-sm text-gray-600 mb-3 cursor-pointer">
        <input
          type="checkbox"
          checked={allSelected}
          className="cursor-pointer"
          onChange={(e) => onChange(e.target.checked ? options : [])}
        />
        Select all that apply
      </label>

      {/* Pills */}
      <div className="flex flex-wrap gap-3">
        {options.map((option) => {
          const isSelected = value.includes(option);
          return (
            <label key={option} className="cursor-pointer">
              <input
                type="checkbox"
                value={option}
                checked={isSelected}
                className="peer hidden"
                onChange={() => handleToggle(option)}
              />
              <div
                className={`px-4 py-2 rounded-sm border text-sm font-medium transition-all ${
                  isSelected
                    ? "bg-primary text-white border-primary"
                    : "border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {option}
              </div>
            </label>
          );
        })}
      </div>
    </div>
  );
}
