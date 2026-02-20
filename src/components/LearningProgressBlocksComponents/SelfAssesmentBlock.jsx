import React from "react";
import { Star } from "lucide-react";
import Container from "../Common/Container";

const sampleData = {
  title: "Skills Self-Rating out of 5",
  initialStatus: "Not started",
  skills: [
    { label: "I understand how light travels", rating: 0 },
    { label: "I can explain reflection and refraction", rating: 0 },
    { label: "I know how eyes process light", rating: 3 },
    { label: "I see God's design in light and vision", rating: 0 },
  ],
};

export default function SelfAssessmentBlock() {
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
                Block 11
              </span>

              <span
                className={`px-4 py-2 rounded-md font-medium bg-purple-100 text-purple-700`}
              >
                Self Assesmenmt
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
            <h2 className="text-lg font-medium text-gray-900 mb-6">
              {sampleData?.title}
            </h2>

            {/* Skills List */}
            <div className="space-y-4">
              {sampleData?.skills.map((skill, skillIndex) => (
                <div key={skillIndex} className="bg-gray-50 rounded-lg p-6">
                  <p className="text-gray-900 mb-3 text-lg">{skill.label}</p>
                  <div className="flex gap-2">
                    {Array.from({length: skill?.rating})?.map((starValue) => (
                      <button
                        key={starValue}
                        className="focus:outline-none transition-transform hover:scale-110"
                      >
                        <Star
                          className={`w-7 h-7 fill-gray-400 text-gray-400`}
                          strokeWidth={1.5}
                        />
                      </button>
                    ))}

                    {Array.from({length: (Number(5)-Number(skill?.rating))})?.map((starValue) => (
                      <button
                        key={starValue}
                        className="focus:outline-none transition-transform hover:scale-110"
                      >
                        <Star
                          className={`w-7 h-7 text-gray-300`}
                          strokeWidth={1.5}
                        />
                      </button>
                    ))}
                   
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 pb-6">
            <div className="border-t border-gray-200 pt-4">
              <p className="text-sm text-gray-700">
                <span className="text-blue-600 font-medium">
                  Student Submitted:
                </span>{" "}
                {sampleData?.initialStatus}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
