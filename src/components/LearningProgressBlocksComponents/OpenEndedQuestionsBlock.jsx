import React from "react";
import Container from "../Common/Container";

const questions = [
  {
    question: "What surprised you most about how light works?",
    timestamp: "January 22, 2026 — 4:30 PM",
    answer:
      "My target customers are teenagers aged 13-17 who love art and creativity. They want affordable supplies and inspiration for their projects. I think they would be interested in subscription boxes with art materials and tutorials.",
  },
  {
    question:
      "How does understanding light help you appreciate God's creation?",
    timestamp: "January 22, 2026 — 4:30 PM",
    answer:
      "My target customers are teenagers aged 13-17 who love art and creativity. They want affordable supplies and inspiration for their projects. I think they would be interested in subscription boxes with art materials and tutorials.",
  },
  {
    question:
      "What real-world problems could you solve with your knowledge of light?",
    timestamp: "January 22, 2026 — 4:30 PM",
    answer:
      "My target customers are teenagers aged 13-17 who love art and creativity. They want affordable supplies and inspiration for their projects. I think they would be interested in subscription boxes with art materials and tutorials.",
  },
];

const teacherResponse = {
  author: "Teacher's Feedback:",
  date: "January 24, 2026 — 4:30 PM",
  text: "“Excellent Answers, Keep Going!”",
};

export default function OpenEndedQuestionsBlock() {
  return (
    <div className="w-full bg-white">
      <Container>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-6 bg-[#F9FAFB] border-b border-gray-200">
            <div className="flex gap-2">
              <span
                className={`px-4 py-2 rounded-md font-medium bg-blue-100 text-blue-700`}
              >
                Block 8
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
          <div className="px-6 py-5 border-b border-gray-100">
            <h2 className="text-lg font-medium text-gray-900">
              Open-Ended Question (title)
            </h2>
          </div>

          {/* Questions List */}
          <div className="px-6 py-4 space-y-6">
            {questions.map((item, index) => (
              <div key={index} className="">
                <p className="text-gray-900 text-lg mb-4 py-4 px-6 bg-[#F9FAFB] rounded-xl border-l-3 border-l-[#E60076]">
                  {index + 1}. {item.question}
                </p>

                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-blue-600 font-medium mb-2">
                    Student Answer:{" "}
                    <span className="text-[#637381]">{item.timestamp}</span>
                  </p>
                  <p className="text-gray-700 leading-relaxed">{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* teachers comment */}
        <div className="bg-gray-50 mt-8 border border-gray-200 rounded-lg p-4">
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
      </Container>
    </div>
  );
}
