import React from "react";
import Container from "../Common/Container";

export default function TextNoteBlocks() {

  const content = {
    title: "This Week's Big Picture",
    text: "Light is one of God's first creations, spoken into existence on Day One. This week, we'll explore how light travels, reflects, and refracts — and how our eyes are wonderfully designed to capture and interpret these light waves. From rainbows to sunsets, from mirrors to magnifying glasses, light reveals the glory of our Creator and enables us to see His beautiful world.",
  };

  return (
    <div className="w-full bg-white">
      <Container>
        <div className="">
          <div className="bg-white shadow-sm border border-[#DFE3E8] rounded-lg overflow-hidden">
            {/* Badges */}
            <div className="flex gap-2 p-6 bg-[#F9FAFB] px-6 py-8 border-b border-b-[#DFE3E8]">
              <span
                className={`px-4 py-2 rounded-md font-medium bg-blue-100 text-blue-700`}
              >
                Block 1
              </span>

              <span
                className={`px-4 py-2 rounded-md font-medium bg-purple-100 text-purple-700`}
              >
                Text Note
              </span>
            </div>

            {/* Content */}
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                {content.title}
              </h2>
              <p className="text-gray-700 leading-relaxed">{content.text}</p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
