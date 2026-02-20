import React from "react";
import { FileText, Calendar } from "lucide-react";
import Container from "../Common/Container";

const resources = [
  {
    id: 1,
    title: "KTA — Wonder Explorers (10-Week Curriculum PDF)",
    description:
      "Complete 10-week curriculum including printable lessons and activities.",
    date: "May 15, 2025",
    type: "PDF",
    size: "24 MB",
    link: "#",
  },
  {
    id: 2,
    title: "KTA — Wonder Explorers (10-Week Curriculum PDF)",
    description: "Improved printable tasks and enhanced project prompts.",
    date: "May 15, 2025",
    type: "PDF",
    size: "18 MB",
    link: "#",
  },
  {
    id: 3,
    title: "KTA — Wonder Explorers (10-Week Curriculum PDF)",
    description:
      "Updated curriculum with expanded worldview scaffolds and new activity sheets.",
    date: "May 15, 2025",
    type: "PDF",
    size: "20 MB",
    link: "#",
  },
];

export default function KingdomDetailsAvailableDownloads() {
  return (
    <div className="bg-white py-12">
      <Container>
        <h2 className="text-4xl font-semibold leading-relaxed text-Text text-center">
          Available Downloads
        </h2>
        <p className="text-center max-w-4xl mx-auto text-lg text-gray-600 leading-relaxed">
          Access all downloadable curriculum files associated with this program.
          Each file contains complete lesson plans, activities, and resources
          for independent learning.
        </p>

        {/* List */}
        <div className="relative mt-10">
          {/* Vertical green line */}
          {/* <div className="absolute left-[ top-8 bottom-8 w-0.5 bg-green-400 z-0 hidden md:block" /> */}

          <div className="flex flex-col gap-6">
            {resources.map((item) => (
              <div
                key={item.id}
                className="relative flex gap-6 border border-gray-200 rounded-xl px-5 py-4 bg-white z-10"
              >
                {/* File icon box */}
                <div className="shrink-0 w-12 h-12 rounded-lg bg-[#A8DADC] flex items-center justify-center">
                  <FileText size={28} className="text-gray-500" />
                </div>

                <div className="flex items-center justify-between gap-6 w-full">
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <p className="text-lg font-semibold text-gray-900 truncate">
                      {item.title}
                    </p>
                    <p className="text-base text-gray-400 mt-0.5 truncate">
                      {item.description}
                    </p>
                    <div className="flex items-center gap-3 mt-2 flex-wrap">
                      <span className="flex items-center gap-1 text-base text-gray-400">
                        <Calendar size={12} className="text-gray-400" />{" "}
                        Released on: {item.date}
                      </span>
                      <span className="text-base bg-gray-100 text-gray-500 px-2 py-0.5 rounded font-medium">
                        {item.type}
                      </span>
                      <span className="text-base bg-gray-100 text-gray-500 px-2 py-0.5 rounded font-medium">
                        {item.size}
                      </span>
                    </div>
                  </div>

                  {/* Button */}
                  <a
                    href={item.link}
                    className="shrink-0 bg-gray-900 text-white text-base font-medium px-4 py-2 rounded-lg hover:bg-gray-700 transition whitespace-nowrap"
                  >
                    View Details
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer note */}
        <p className="text-lg text-gray-400 text-center mt-6">
          Note: Downloads do not unlock student dashboards, live classes or
          community features. These files are for personal.
        </p>
      </Container>
    </div>
  );
}
