import React from "react";
import Container from "../Common/Container";

export default function BibleConnectionBlocks() {
  const content = {
    title: "The LORD is my light and my salvation—whom shall I fear?",
    source: "Psalm 27:1",
  };
  return (
    <div className="w-full bg-white">
      <Container>
        <div className="">
          <div className="bg-white shadow-sm border border-[#DFE3E8] rounded-lg overflow-hidden">
            {/* Badges */}
            <div className="flex gap-2 mb-6 bg-[#F9FAFB] px-6 py-8 border-b border-b-[#DFE3E8]">
              <span
                className={`px-4 py-2 rounded-md font-medium bg-blue-100 text-blue-700`}
              >
                Block 2
              </span>

              <span
                className={`px-4 py-2 rounded-md font-medium bg-purple-100 text-purple-700`}
              >
                Bible Connection
              </span>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="py-5 px-8 rounded-2xl bg-[#EFF6FF] border border-[#BEDBFF] border-l-4 border-l-[#328EFF]">
                <blockquote className="text-lg font-medium text-Text italic">
                  "{content?.title}" — <span>{content?.source}</span>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
