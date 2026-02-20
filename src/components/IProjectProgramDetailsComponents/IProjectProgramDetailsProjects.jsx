import React from "react";
import Container from "../Common/Container";
import { BookOpen, Clock, Download, Users } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import ProgramDetailsProjectEnrollManage from "./IProjectProgramDetailsProjects/ProgramDetailsProjectEnrollManage";

const projects = [
  {
    id: 1,
    title: "Mission to Mars: The Faith & Science Challenge",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
    ages: "Ages: 9-12",
    duration: "10 weeks",
    sessions: "1 on 1 session",
    type: "Group",
    tags: ["Cohort", "Mentor", "DIY"],
    isMentor: true,
    isDIY: true,
    description:
      "Combine space science and faith perspectives to design a Mars colony.",
    outcomes: [
      "Integrate biblical principles with scientific inquiry",
      "Develop critical thinking about space exploration",
      "Create comprehensive colony design proposal",
    ],
    categories: ["STEM", "Faith-Integrated", "Innovation"],
    price: "From $99",
    status: "Open",
    statusColor: "text-teal-600 bg-teal-50",
    whatsIncluded: {
      syllabusHighlights: [
        "Space science and planetary systems",
        "Theological perspectives on creation and stewardship",
        "Engineering and life support systems",
      ],
      downloadable: [
        "Mars mission guide",
        "Faith integration journal",
        "Colony blueprint templates",
      ],

      mentoring: ["Bi-weekly 1:1 sessions + monthly group discussions"],
    },
  },
  {
    id: 2,
    title: "Mission to Mars: The Faith & Science Challenge",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80",
    ages: "Ages: 9-12",
    duration: "10 weeks",
    sessions: "1 on 1 session",
    type: "Group",
    tags: ["Cohort", "Mentor"],
    isMentor: true,
    isDIY: false,
    description:
      "Combine space science and faith perspectives to design a Mars colony.",
    outcomes: [
      "Integrate biblical principles with scientific inquiry",
      "Develop critical thinking about space exploration",
      "Create comprehensive colony design proposal",
    ],
    categories: ["STEM", "Faith-Integrated", "Innovation"],
    price: "From $99",
    status: "Limited",
    statusColor: "text-amber-600 bg-amber-50",
    whatsIncluded: {
      syllabusHighlights: [
        "Space science and planetary systems",
        "Theological perspectives on creation and stewardship",
        "Engineering and life support systems",
      ],
      downloadable: [
        "Mars mission guide",
        "Faith integration journal",
        "Colony blueprint templates",
      ],
      mentoring: ["Bi-weekly 1:1 sessions + monthly group discussions"],
    },
  },
  {
    id: 3,
    title: "Mission to Mars: The Faith & Science Challenge",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
    ages: "Ages: 9-12",
    duration: "10 weeks",
    sessions: "1 on 1 session",
    type: "Group",
    tags: ["Cohort", "DIY"],
    isMentor: false,
    isDIY: true,
    description:
      "Combine space science and faith perspectives to design a Mars colony.",
    outcomes: [
      "Integrate biblical principles with scientific inquiry",
      "Develop critical thinking about space exploration",
      "Create comprehensive colony design proposal",
    ],
    categories: ["STEM", "Faith-Integrated", "Innovation"],
    price: "From $99",
    status: "Open",
    statusColor: "text-teal-600 bg-teal-50",
    whatsIncluded: {
      syllabusHighlights: [
        "Space science and planetary systems",
        "Theological perspectives on creation and stewardship",
        "Engineering and life support systems",
      ],
      downloadable: [
        "Mars mission guide",
        "Faith integration journal",
        "Colony blueprint templates",
      ],
      mentoring: ["Bi-weekly 1:1 sessions + monthly group discussions"],
    },
  },
];

export default function IProjectProgramDetailsProjects() {
  return (
    <div className="w-full bg-white py-14">
      <Container>
        <div>
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Explore Active and Previously Completed iProjects
            </h1>
            <p className="text-slate-600 text-lg max-w-3xl mx-auto">
              Join ongoing projects that inspire innovation, leadership, and
              creativity. Group classes are also available at various times
              throughout the year
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl shadow-lg overflow-visible hover:shadow-2xl transition-shadow duration-300 flex flex-col"
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Project Content */}
                <div className="p-6">
                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    {project.title}
                  </h3>

                  {/* Meta Info */}
                  <div className="flex items-center gap-4 text-sm text-slate-600 mb-3">
                    <span className="flex items-center gap-1">
                      <Users size={16} />
                      {project.ages}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={16} />
                      {project.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={16} />
                      {project.type}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-600 mb-4">
                    <BookOpen size={16} />
                    <span>{project.sessions}</span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, index) => {
                      const color =
                        tag?.toLowerCase() === "cohort"
                          ? "text-[#144AE6] bg-[#EFF6FF] border-[#BEDBFF]"
                          : tag?.toLowerCase() === "mentor"
                            ? "text-[#0D996F] bg-[#ECFDF5] border-[#A4F4CF]"
                            : "text-[#9100DB] bg-[#FAF5FF] border-[#E9D4FF]";
                      return (
                        <span
                          key={index}
                          className={`px-3 py-2 text-sm border font-medium rounded-xl ${color}`}
                        >
                          {tag}
                        </span>
                      );
                    })}
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 text-sm mb-4">
                    {project.description}
                  </p>

                  {/* Key Outcomes */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-slate-900 mb-2">
                      Key Outcomes:
                    </h4>
                    <ul className="space-y-1">
                      {project.outcomes.map((outcome, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2 text-sm text-slate-600"
                        >
                          <span className="text-green-500 mt-1">✓</span>
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Categories */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.categories.map((category, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-slate-100 text-slate-700"
                      >
                        {category}
                      </span>
                    ))}
                  </div>

                  {/* Price and Status */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-bold text-slate-900">
                      {project.price}
                    </span>
                    <span
                      className={`px-3 py-1 text-xs font-semibold rounded-full ${project.statusColor}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <ProgramDetailsProjectEnrollManage />

                  <div className="flex gap-2">
                    {project?.isMentor && (
                      <button className="flex-1 flex items-center justify-center gap-2 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                        <Users size={16} />
                        Mentor
                      </button>
                    )}

                    {project?.isDIY && (
                      <button className="flex-1 flex items-center justify-center gap-2 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                        <Download size={16} />
                        DIY
                      </button>
                    )}
                  </div>

                  {/* What's Included Accordion */}
                  <div className="mt-3 relative">
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem
                        value="whats-included"
                        className="border border-slate-200 rounded-lg overflow-visible"
                      >
                        <AccordionTrigger className="px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:no-underline">
                          What's Included
                        </AccordionTrigger>
                        <AccordionContent className="absolute top-full left-0 right-0 z-10 bg-white border border-slate-200 rounded-lg shadow-lg mt-1 px-4 pb-4">
                          {/* Syllabus Highlights */}
                          <div className="mt-2">
                            <h4 className="text-sm font-semibold text-slate-900 mb-2">
                              Syllabus highlights
                            </h4>
                            <ul className="space-y-2">
                              {project.whatsIncluded.syllabusHighlights.map(
                                (item, index) => (
                                  <li
                                    key={index}
                                    className="flex items-start gap-2 text-sm text-slate-600"
                                  >
                                    <span className="text-slate-400 mt-0.5">
                                      •
                                    </span>
                                    <span>{item}</span>
                                  </li>
                                ),
                              )}
                            </ul>
                          </div>

                          {/* Downloadable */}
                          <div className="mt-4">
                            <h4 className="text-sm font-semibold text-slate-900 mb-2">
                              Downloadable
                            </h4>
                            <ul className="space-y-2">
                              {project.whatsIncluded.downloadable.map(
                                (item, index) => (
                                  <li
                                    key={index}
                                    className="flex items-start gap-2 text-sm text-slate-600"
                                  >
                                    <span className="text-slate-400 mt-0.5">
                                      •
                                    </span>
                                    <span>{item}</span>
                                  </li>
                                ),
                              )}
                            </ul>
                          </div>

                          {/* Mentoring */}
                          <div className="mt-4">
                            <h4 className="text-sm font-semibold text-slate-900 mb-2">
                              Mentoring
                            </h4>
                            <ul className="space-y-2">
                              {project.whatsIncluded.mentoring.map(
                                (item, index) => (
                                  <li
                                    key={index}
                                    className="flex items-start gap-2 text-sm text-slate-600"
                                  >
                                    <span className="text-slate-400 mt-0.5">
                                      •
                                    </span>
                                    <span>{item}</span>
                                  </li>
                                ),
                              )}
                            </ul>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
