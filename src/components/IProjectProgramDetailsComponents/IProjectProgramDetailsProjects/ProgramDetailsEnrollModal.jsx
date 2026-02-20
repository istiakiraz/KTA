import React, { useState } from "react";
import Modal from "../../Common/Modal";
import { X, Calendar, Clock, Users } from "lucide-react";

const cohorts = [
  {
    id: 1,
    startDate: "January 22, 2025",
    timezone: "PST",
    schedule: "Mondays & Wednesdays",
    time: "4:00 PM - 5:30 PM",
    availableSeats: 8,
    totalSeats: 12,
    status: "available",
  },
  {
    id: 2,
    startDate: "January 22, 2025",
    timezone: "PST",
    schedule: "Mondays & Wednesdays",
    time: "4:00 PM - 5:30 PM",
    availableSeats: 8,
    totalSeats: 12,
    status: "available",
  },
  {
    id: 3,
    startDate: "January 22, 2025",
    timezone: "PST",
    schedule: "Mondays & Wednesdays",
    time: "4:00 PM - 5:30 PM",
    availableSeats: 2,
    totalSeats: 12,
    status: "almost-full",
  },
];

export default function ProgramDetailsEnrollModal({ isOpen, onClose, onJoin }) {
  const [selectedCohort, setSelectedCohort] = useState(null);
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
          {/* <button className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-5 h-5" />
          </button> */}
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-base font-semibold text-gray-900 mb-2">
            Select a Cohort
          </h3>
          <p className="text-sm text-gray-600 mb-6">
            Choose a start date and meeting time that works best for your
            schedule.
          </p>

          {/* Cohort Options */}
          <div className="space-y-4">
            {cohorts.map((cohort) => (
              <button
                key={cohort.id}
                onClick={() => setSelectedCohort(cohort.id)}
                className={`w-full text-left border-2 rounded-xl p-4 transition-all ${
                  selectedCohort === cohort.id
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300 bg-white"
                }`}
              >
                {/* Date and Timezone */}
                <div className="flex items-start gap-3 mb-3">
                  <div className="bg-blue-100 rounded-lg p-2">
                    <Calendar className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Start In: {cohort.startDate}
                    </p>
                    <p className="text-xs text-gray-500">
                      Timezone: {cohort.timezone}
                    </p>
                  </div>
                </div>

                {/* Schedule and Time */}
                <div className="flex items-center gap-4 mb-3 ml-11">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Clock className="w-4 h-4" />
                    <span>{cohort.schedule}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Clock className="w-4 h-4" />
                    <span>{cohort.time}</span>
                  </div>
                </div>

                {/* Availability Badge */}
                <div className="ml-11 flex items-center gap-2">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-md text-xs font-medium ${
                      cohort.status === "available"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {cohort.availableSeats} of {cohort.totalSeats} seats
                    available
                  </span>
                  {cohort.status === "almost-full" && (
                    <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-medium bg-orange-100 text-orange-700">
                      Almost full
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 pt-0">
          <button
            type="button"
            disabled={!selectedCohort}
            onClick={() => onJoin()}
            className={`w-full py-3 px-4 rounded-lg font-medium transition-all ${
              selectedCohort
                ? "bg-gray-900 text-white hover:bg-gray-800"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            Continue
          </button>
        </div>
      </div>
    </Modal>
  );
}
