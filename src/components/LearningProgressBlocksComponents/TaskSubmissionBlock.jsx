import React from "react";
import Container from "./../Common/Container";
import { CloudUpload } from "lucide-react";

const teacherResponse = {
  author: "Teacher's Feedback:",
  date: "January 24, 2026 — 4:30 PM",
  text: "“Good Progress, Keep Going!”",
};

const contents = [
  {
    title: "Research Notes.pdf",
  },
];

export default function TaskSubmissionBlock() {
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
                    Block 6
                  </span>

                  <span
                    className={`px-4 py-2 rounded-md font-medium bg-purple-100 text-purple-700`}
                  >
                    Task Submission
                  </span>
                </div>
                <span
                  className={`px-4 py-2 rounded-md font-medium text-sm bg-[#EFF1F4] border border-[#DFE3E8]`}
                >
                  Required Submission
                </span>
              </div>

              {/* Form Content */}
              <div className="p-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                  Upload Your Research Notes
                </h2>

                {/* Submission Info */}
                <div className="mb-6 p-4 rounded-lg border border-gray-200">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium text-blue-600">
                      Student Submitted:
                    </span>{" "}
                    January 22, 2026 — 4:30 PM
                  </p>

                  {/* File Upload */}
                  <div className="my-6">
                    {contents?.map((content, idx) => (
                      <div
                        key={idx}
                        className="w-full py-2.5 px-6 bg-[#F9FAFB] border border-gray-300 rounded-lg hover:border-blue-400 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3 text-gray-500">
                          <span>
                            <CloudUpload />
                          </span>

                          <p className="text-gray-700 font-medium">
                            {content?.title}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="">
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <div className="mb-2">
                      <span className="font-semibold text-green-600">
                        Teecher's Feedback
                      </span>
                      <span className="text-gray-500 text-sm ml-2">
                        {teacherResponse.date}
                      </span>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      {teacherResponse.text}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
