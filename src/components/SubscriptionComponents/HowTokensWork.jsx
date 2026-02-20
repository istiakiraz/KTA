import React from 'react';

const steps = [
  {
    number: "1",
    title: "Step 1 — Subscribe",
    description: "Get a monthly top-up of tokens into your family wallet."
  },
  {
    number: "2",
    title: "Step 2 — Spend",
    description: "Use tokens for independent courses, downloads, marketplace classes, and events."
  },
  {
    number: "3",
    title: "Step 3 — Roll Over",
    description: "Unused tokens roll over month-to-month for up to 12 months."
  }
];

export default function HowTokensWork() {
  return (
    <div className="w-10/12 mx-auto 2xl:w-8/12  py-6">
      <h2 className="text-xl font-bold text-primary mb-6">How Tokens Work</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((step) => (
          <div 
            key={step.number} 
            className="bg-white border border-gray-200 rounded-2xl p-8  min-h-55 flex flex-col justify-start"
          >
            {/* Number Circle */}
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center mb-6">
              <span className="text-primary font-semibold text-sm">
                {step.number}
              </span>
            </div>

            {/* Content */}
            <div className="space-y-3">
              <h3 className=" font-medium text-primary">
                {step.title}
              </h3>
              <p className="text-[#4a5568] text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}