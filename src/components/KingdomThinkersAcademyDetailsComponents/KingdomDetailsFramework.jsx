import React from "react";
import Container from "../Common/Container";

const curriculumFramework = [
  {
    id: 1,
    point:
      "Themes generally run on 10-week cycles; 'Made In His Image' may run across the full year as a throughline.",
  },
  {
    id: 2,
    point:
      "Each age group has a Big Picture that frames the inquiry—a clear truth statement/proposition that guides questions and assessment.",
  },
  {
    id: 3,
    point:
      "Learners document questions, evidence, and reflections; parents and mentors coach the process.",
  },
  {
    id: 4,
    point:
      "Themes act as lenses that shape units and projects-Scripture anchors each inquiry.",
  },
  {
    id: 5,
    point:
      "Assessment emphasises growth of character, understanding, and skill alongside product quality.",
  },
];

export default function KingdomDetailsFramework() {
  const firstFramework = curriculumFramework?.slice(0, 2);
  const secodFramework = curriculumFramework?.slice(2, 5);

  console.log(secodFramework);
  return (
    <div className="w-full py-14 bg-white">
      <Container>
        <div>
          <h2 className="text-4xl font-medium leading-14 text-center mb-10">
            How the Framework works
          </h2>

          {/* 1st one */}
          <div className="grid grid-cols-2 gap-6 mb-8">
            {firstFramework?.map((item, index) => (
              <div
                key={index}
                className="p-5 rounded-2xl border border-[#DFE3E8]"
              >
                <p className="text-base text-[#2B3232] leading-relaxed">
                  {item?.point}
                </p>
              </div>
            ))}
          </div>

          {/* 2nd */}
          <div className="grid grid-cols-3 gap-6">
            {secodFramework?.map((item, index) => (
              <div
                key={index}
                className="p-5 rounded-2xl border border-[#DFE3E8]"
              >
                <p className="text-base text-[#2B3232] leading-relaxed">
                  {item?.point}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
