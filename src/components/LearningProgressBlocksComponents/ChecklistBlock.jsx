import React from "react";
import { Check } from "lucide-react";
import Container from "../Common/Container";

const sampleData = {
  title: "Presentation Readiness Checklist",
  timestamp: "January 22, 2026 — 4:30 PM",
  items: [
    { label: "Project is complete and tested", checked: true },
    { label: "I can explain how it works", checked: true },
    { label: "I've prepared visual aids or photos", checked: false },
    { label: "I've practiced my presentation", checked: false },
  ],
};

export default function ChecklistBlock() {
  return (
    <div className="w-full bg-white">
      <Container>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {/* Header */}
          <div className="flex items-center justify-between p-6 bg-[#F9FAFB] border-b border-gray-200">
            <div className="flex gap-2">
              <span
                className={`px-4 py-2 rounded-md font-medium bg-blue-100 text-blue-700`}
              >
                Block 9
              </span>

              <span
                className={`px-4 py-2 rounded-md font-medium bg-purple-100 text-purple-700`}
              >
                Open-Ended Question
              </span>
            </div>
            <span
              className={`px-4 py-2 rounded-md font-medium text-sm bg-[#EFF1F4] border border-[#DFE3E8]`}
            >
              Required Submission
            </span>
          </div>

          {/* Title */}
          <div className="px-6 py-6">
            <h2 className="text-lg font-normal text-gray-900 mb-6">
              {sampleData?.title}
            </h2>

            {/* Checklist Items */}
            <div className="space-y-3">
              {sampleData?.items.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 py-3 px-4 bg-gray-50 rounded-lg"
                >
                  <div
                    className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${
                      item.checked
                        ? "bg-green-500"
                        : "bg-white border-2 border-gray-300"
                    }`}
                  >
                    {item.checked && (
                      <Check className="w-4 h-4 text-white" strokeWidth={3} />
                    )}
                  </div>
                  <span className="text-gray-700">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 pb-6">
            <div className="border-t border-gray-200 pt-4">
              <p className="text-gray-700">
                <span className="text-blue-600 font-medium">
                  Student Last Updated:
                </span>{" "}
                {sampleData?.timestamp}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
