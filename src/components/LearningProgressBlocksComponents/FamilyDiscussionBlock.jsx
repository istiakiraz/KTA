import React from "react";
import Container from "../Common/Container";

export default function FamilyDiscussionBlock() {
  const submission = {
    label: "Required Submission",
    bgColor: "bg-gray-100",
    textColor: "text-gray-700",
  };

  const reflection = {
    title: "Family Feedback",
    description:
      "Share your project with family members and record their thoughts",
    studentResponse: {
      author: "Student Response:",
      date: "January 22, 2026 — 4:30 PM",
      text: "My target customers are teenagers aged 13-17 who love art and creativity. They want affordable supplies and inspiration for their projects. I think they would be interested in subscription boxes with art materials and tutorials.",
    },
    // teacherResponse: {
    //   author: "Teacher's Feedback:",
    //   date: "January 24, 2026 — 4:30 PM",
    //   text: "“You’ve identified your target audience very clearly! I love how you focused on their age, interests, and what they value. This shows strong awareness of what your customers actually need. Great job thinking from the customer’s perspective — keep building on this!”",
    // },
  };
  return (
    <div className="w-full bg-white">
      <Container>
        <div className="">
          <div className="bg-white shadow-sm border border-[#DFE3E8] rounded-lg overflow-hidden">
            {/* Badges */}
            <div className="flex items-center justify-between mb-6 bg-[#F9FAFB] px-6 py-8 border-b border-b-[#DFE3E8]">
              <div className="flex gap-2">
                <span
                  className={`px-4 py-2 rounded-md font-medium bg-blue-100 text-blue-700`}
                >
                  Block 10
                </span>

                <span
                  className={`px-4 py-2 rounded-md font-medium bg-purple-100 text-purple-700`}
                >
                  Family Discussion
                </span>
              </div>
              <span
                className={`px-4 py-2 rounded-md font-medium text-sm ${submission.bgColor} ${submission.textColor}`}
              >
                {submission.label}
              </span>
            </div>

            {/* Main Content */}
            <div className="mb-6 px-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                {reflection.title}
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {reflection.description}
              </p>
            </div>

            {/* Student Response */}
            <div className="px-6 pb-6">
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <div className="mb-2">
                  <span className="font-semibold text-blue-600">
                    Student's Response
                  </span>
                  <span className="text-gray-500 text-sm ml-2">
                    {reflection.studentResponse.date}
                  </span>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  {reflection.studentResponse.text}
                </p>
              </div>
            </div>

            {/* teachers feedback */}
            {reflection?.teacherResponse && (
              <div className="px-6 pb-6">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <div className="mb-2">
                    <span className="font-semibold text-green-600">
                      Teecher's Feedback
                    </span>
                    <span className="text-gray-500 text-sm ml-2">
                      {reflection.teacherResponse.date}
                    </span>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    {reflection.teacherResponse.text}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}
