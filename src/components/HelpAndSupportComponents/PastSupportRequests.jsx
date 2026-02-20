import { ChevronRight } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

export default function PastSupportRequests() {
  const supportRequests = [
    {
      id: 1,
      type: "TECHNICAL ISSUE",
      category: "Billing & Payments",
      description:
        "My child is unable to access lesson 5 in their Math course. When they click on it, they get an error message saying 'Content not available yet.' We need to access this lesson for today's assignment.",
      time: "2 days ago",
    },
    {
      id: 2,
      type: "TECHNICAL ISSUE",
      category: "Billing & Payments",
      description:
        "My child is unable to access lesson 5 in their Math course. When they click on it, they get an error message saying 'Content not available yet.' We need to access this lesson for today's assignment.",
      time: "2 days ago",
    },
  ];

  return (
    <div className="my-10">
      <h3 className="text-3xl font-medium text-primary mb-2">
        Your Past Support Requests
      </h3>
      <p className="text-gray-400">
        Track the status of your previously submitted tickets and safety reports
      </p>

      <hr className="my-8 border-gray-700" />

      <div className="space-y-6">
        {supportRequests.map((request) => (
          <div
            key={request.id}
            className="border border-gray-200 rounded-lg p-5 "
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-blue-500">
                  {" "}
                  CONTACT SUPPORT •
                </span>
                <span className="text-sm font-semibold text-blue-500">
                  {request.type}
                </span>
              </div>
            </div>

            <h4 className="text-lg font-medium  mb-2">{request.category}</h4>

            <p className="text-gray-400 mb-4">{request.description}</p>
            <hr className="mb-4" />
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">{request.time}</span>
              <Link
                to="/parent/support-message-details"
                className="text-blue-500 hover:underline font-medium text-sm flex items-center gap-1"
              >
                View Details <ChevronRight size={20} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
