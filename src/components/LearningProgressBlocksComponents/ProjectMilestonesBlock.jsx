import React from "react";
import Container from "../Common/Container";
import { Check } from "lucide-react";

export default function ProjectMilestonesBlock() {
  const milestones = [
    { id: 1, title: "Design sketch completed", status: "done" },
    { id: 2, title: "Gather materials", status: "done" },
    { id: 3, title: "Build prototype", status: "in-progress" },
    { id: 4, title: "Test and refine", status: "not-started" },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case "done":
        return "bg-green-100 text-green-700 border-green-200";
      case "in-progress":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "not-started":
        return "bg-gray-100 text-gray-600 border-gray-200";
      default:
        return "bg-gray-100 text-gray-600 border-gray-200";
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case "done":
        return "Done";
      case "in-progress":
        return "In Progress";
      case "not-started":
        return "Not Started";
      default:
        return "Not Started";
    }
  };

  const getIconStyle = (status) => {
    switch (status) {
      case "done":
        return "bg-green-500 border-green-500";
      case "in-progress":
        return "bg-blue-500 border-blue-500";
      case "not-started":
        return "bg-white border-gray-300";
      default:
        return "bg-white border-gray-300";
    }
  };

  const renderIcon = (status) => {
    if (status === "done") {
      return (
        <div
          className={`w-6 h-6 rounded-full flex items-center justify-center ${getIconStyle(status)}`}
        >
          <Check className="w-4 h-4 text-white" strokeWidth={3} />
        </div>
      );
    } else if (status === "in-progress") {
      return (
        <div
          className={`w-6 h-6 rounded-full flex items-center justify-center ${getIconStyle(status)}`}
        >
          <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
        </div>
      );
    } else {
      return (
        <div
          className={`w-6 h-6 rounded-full border-2 ${getIconStyle(status)}`}
        ></div>
      );
    }
  };

  return (
    <div>
      <Container>
        <div className="">
          <div className="">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              {/* Header */}
              <div className="flex items-center justify-between p-6 bg-[#F9FAFB] border-b border-gray-200">
                <div className="flex gap-2">
                  <span
                    className={`px-4 py-2 rounded-md font-medium bg-blue-100 text-blue-700`}
                  >
                    Block 7
                  </span>

                  <span
                    className={`px-4 py-2 rounded-md font-medium bg-purple-100 text-purple-700`}
                  >
                    Project Milestones
                  </span>
                </div>
                <span
                  className={`px-4 py-2 rounded-md font-medium text-sm bg-[#EFF1F4] border border-[#DFE3E8]`}
                >
                  Required Submission
                </span>
              </div>

              {/* Title */}
              <div className="px-6 py-5 border-b border-gray-100">
                <h2 className="text-lg font-normal text-Text">
                  Project Milestones (title)
                </h2>
              </div>

              {/* Milestones List */}
              <div className="px-6 py-4">
                <div className="space-y-3">
                  {milestones.map((milestone) => (
                    <div
                      key={milestone.id}
                      className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        {renderIcon(milestone.status)}
                        <span className="text-gray-900">
                          {milestone.title}
                        </span>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-md text-xs font-medium border ${getStatusStyle(
                          milestone.status,
                        )}`}
                      >
                        {getStatusLabel(milestone.status)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-gray-100">
                <div className="bg-blue-50 rounded-lg px-4 py-3">
                  <p className="text-sm text-gray-700">
                    <span className="text-blue-600 font-medium">
                      Student Last Updated:
                    </span>{" "}
                    January 22, 2026 — 4:30 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
