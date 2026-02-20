import React from "react";
import Container from "../Common/Container";

const vocabulary = {
  title: "This Weeks Vocabulary",
  words: [
    {
      term: "Reflection",
      definition: "When light bounces off a surface",
    },
    {
      term: "Optics",
      definition: "The study of light and vision",
    },
    {
      term: "Wavelength",
      definition: "Distance between light wave peaks",
    },
    {
      term: "Refraction",
      definition: "When light bends passing through materials",
    },
    {
      term: "Prism",
      definition: "Object that separates light into colors",
    },
    {
      term: "Retina",
      definition: "Light-sensitive layer in the eye",
    },
  ],
};

export default function VocabularyWordBlock() {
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
                Block 12
              </span>

              <span
                className={`px-4 py-2 rounded-md font-medium bg-purple-100 text-purple-700`}
              >
                Vocabulary Words
              </span>
            </div>
          </div>

          {/* Title */}
          <div className="px-6 py-6">
            <h2 className="text-xl font-medium text-gray-900 mb-6">
              {vocabulary?.title}
            </h2>

            {/* Checklist Items */}
            <div className="space-y-3 grid grid-cols-2 gap-5">
              {vocabulary?.words?.map((item, index) => (
                <div
                  key={index}
                  className="p-6 bg-[#F9FAFB] rounded-lg space-y-2"
                >
                  <p className="text-lg text-Text">{item?.term}</p>
                  <p className="text-[#717182]">{item?.definition}</p>
                  
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
