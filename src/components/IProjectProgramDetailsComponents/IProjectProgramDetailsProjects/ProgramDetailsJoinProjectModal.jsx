import React, { useState } from "react";
import { X, Users, ChevronDown } from "lucide-react";
import Modal from "../../Common/Modal";

export default function ProgramDetailsJoinProjectModal({ isOpen, onClose }) {
  const [selectedLearner, setSelectedLearner] = useState("");
  const [open, setOpen] = useState(false);

  const learners = [
    { id: 1, name: "John Doe" },
    { id: 2, name: "Jane Smith" },
    { id: 3, name: "Mike Johnson" },
  ];
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="relative">
        {/* Header */}
        <div className="border-b border-gray-200 p-6 flex items-start gap-4">
          <div className="bg-blue-100 rounded-full p-3">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-gray-900">
              Join This iProject
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Mission to Mars: The Faith & Science Challenge
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Select Learner Header */}
          <h3 className="text-base font-semibold text-gray-900">
            Select Learner
          </h3>

          {/* Selected Cohort Info */}
          <div className="bg-blue-50 rounded-xl p-4">
            <p className="text-xs font-medium text-gray-600 mb-2">
              Selected Cohort:
            </p>
            <p className="text-sm font-semibold text-gray-900 mb-1">
              Start In: January 22, 2025 <span className="font-normal">•</span>{" "}
              PST
            </p>
            <p className="text-sm text-gray-700">
              Mondays & Wednesdays at 4:00 PM - 5:30 PM
            </p>
          </div>

          {/* Price */}
          <div className="bg-gray-50 rounded-xl p-4 flex items-center justify-between">
            <span className="text-sm font-medium text-gray-900">Price</span>
            <span className="text-lg font-semibold text-gray-900">$99</span>
          </div>

          {/* Select Child/Student Dropdown */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">
              Select Child/Student
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpen(!open)}
                className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-left flex items-center justify-between hover:border-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <span
                  className={
                    selectedLearner ? "text-gray-900" : "text-gray-400"
                  }
                >
                  {selectedLearner || "Choose a learner"}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}
                />
              </button>

              {/* Dropdown Menu */}
              {open && (
                <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg">
                  {learners.map((learner) => (
                    <button
                      key={learner.id}
                      onClick={() => {
                        setSelectedLearner(learner.name);
                        setOpen(false);
                      }}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg text-sm text-gray-900"
                    >
                      {learner.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="p-6 pt-0 flex gap-3">
          <button className="flex-1 py-3 px-4 rounded-lg font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 transition-colors">
            Back
          </button>
          <button
            disabled={!selectedLearner}
            className={`flex-2 py-3 px-4 rounded-lg font-medium transition-all ${
              selectedLearner
                ? "bg-gray-900 text-white hover:bg-gray-800"
                : "bg-gray-900 text-white opacity-50 cursor-not-allowed"
            }`}
          >
            Confirm Payment
          </button>
        </div>

        {/* Bottom Accent */}
        <div className="h-1 bg-linear-to-r from-yellow-400 via-orange-400 to-yellow-400 rounded-b-2xl"></div>
      </div>
    </Modal>
  );
}
