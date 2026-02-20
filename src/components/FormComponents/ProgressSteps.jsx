import { Minus } from "lucide-react";
import React from "react";

export default function ProgressSteps({ steps, currentStep }) {
  return (
    <div className="flex w-11/12 2xl:w-9/12 mx-auto mt-10 justify-between items-center">
      {steps.map((step, idx) => {
        const isCompleted = idx < currentStep;
        const isCurrent = idx === currentStep;
        const isLastStep = idx === steps.length - 1;

        return (
          <div
            key={`${step.key}-${idx}`}
            className="flex gap-20 justify-between text-lg items-center"
          >
            <div className="flex gap-3  items-center">
              <div
                className={`${
                  isCompleted || isCurrent
                    ? "bg-primary text-white h-8 flex items-center justify-center w-8 text-center rounded-full"
                    : ""
                }`}
              >
                {idx + 1}
              </div>
              <p>{step.name}</p>
            </div>

            {!isLastStep && <Minus />}
          </div>
        );
      })}
    </div>
  );
}
