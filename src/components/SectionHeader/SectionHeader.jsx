import React from "react";

export default function SectionHeader({ title, description, className }) {
  return (
    <div className={`bg-[#F7F7F7] py-8 ${className}`}>
      <div className="w-10/12 mx-auto 2xl:w-8/12">
        <h2 className="text-4xl font-bold text-primary mb-2">{title}</h2>
        <p className="text-lg text-gray-600">{description}</p>
      </div>
    </div>
  );
}
