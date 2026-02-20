import React from "react";
import {
  Lightbulb,
  UsersRound,
  House,
} from "lucide-react";
import Container from "../Common/Container";

const projectOptions = [
  {
    id: 1,
    title: "Design Your Own Pathway",
    description:
      "Students can build a completely personalized learning journey from scratch — choosing a topic they're passionate about and developing it into a guided, inquiry-based project with mentor support.",
    icon: <Lightbulb />,
    color: "#368AF1",
  },
  {
    id: 2,
    title: "Work with a Mentor on a Proven iProject",
    description:
      "Select from a library of previously completed iProjects and work alongside an experienced mentor to deepen understanding, extend learning goals, and develop new skills through hands-on exploration.",
    icon: <UsersRound />,
    color: "#10B987",
  },
  {
    id: 3,
    title: "DIY iProjects at Home",
    description:
      "Families can download ready-made iProject packs to complete at their own pace. These resources include guides, templates, and reflection tools — making it easy to lead your child through an engaging, Kingdom-centered project from home.",
    icon: <House />,
    color: "#F6980E",
  },
];

export default function IProjectProhramDetailsHowWorks() {
  return (
    <div className="w-full bg-white pt-10 pb-16">
      <Container>
        <div className="">
          {/* Header */}
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-[40px] medium text-Primary mb-4 tracking-tight">
              How iProject Works
            </h2>
            <p className="text-gray-600 text-base leading-relaxed max-w-4xl  mx-auto">
              Design, Mentor, or DIY — Learning That Fits Your Family
              <br />
              iProject International gives students the freedom to learn their
              way. Every pathway combines inquiry-based learning, biblical
              values, and real-world application — whether you're guided by a
              mentor or exploring at home with your family.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mb-9">
            {projectOptions.map((data, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#DFE3E8] shadow-sm hover:shadow-md transition-shadow duration-300 p-8 flex flex-col items-center text-center gap-4"
              >
                <div
                  className={`w-16 h-16 rounded-2xl text-3xl text-white flex items-center justify-center`} style={{backgroundColor: `${data?.color}`}}
                >
                  {data?.icon}
                </div>
                <h3 className="text-[#1a2744] font-bold text-xl leading-snug">
                  {data?.title}
                </h3>
                <p className="text-gray-500 text-base leading-relaxed">
                  {data?.description}
                </p>
              </div>
            ))}
          </div>

          <div className="p-6 rounded-2xl bg-[#FAFDFC] border border-[#CEF1E6]">
            <p className="text-lg text-[#2B3232] text-center leading-relaxed">
              Whether students create something new, collaborate with a mentor,
              or learn together as a family, every iProject pathway leads to
              growth in wisdom, creativity, and purpose.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
