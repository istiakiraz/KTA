import React from "react";
import Container from "../Common/Container";
import {
  Heart,
  Leaf,
  HandHelping,
//   Infinity,
  Globe,
  FileSpreadsheet,
  Download,
  Infinity
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const themes = [
  {
    id: "made-in-his-image",
    label: "Made In His Image",
    icon: <Heart className="w-5 h-5 text-rose-400" />,
    explore:
      "Identity, dignity, gifts, and vocation under God; Christ-like character, habits, and service.",
    projects: [
      "Ages 5–12: Image Bearers",
      "portrait + testimony mini-book.",
      "Ages 13–18: Vocation interview series & calling reflection.",
    ],
    skills: [
      "Reflective writing, presentation, service-planning.",
      "Goal setting & habit tracking (stewardship).",
    ],
    scripture: "Scripture threads: Genesis 1:26–27; Psalm 139; Ephesians 2:10.",
  },
  {
    id: "creation",
    label: "Creation",
    icon: <Leaf className="w-5 h-5 text-emerald-400" />,
    explore:
      "Wonder, science, design, and stewardship; investigating God's world with care and curiosity.",
    projects: [
      "Ages 5–12: Backyard biodiversity field journal.",
      "Ages 13–18: Sustainable product prototype & pitch.",
    ],
    skills: [
      "Scientific method, data capture, systems thinking.",
      "Design Cycle: empathise + ideate + prototype + test.",
    ],
    scripture:
      "Scripture threads: Genesis 1 – 2; Psalm 19; Colossians 1:16 – 17.",
  },
  {
    id: "in-his-hands",
    label: "In His Hands",
    icon: <HandHelping className="w-5 h-5 text-blue-400" />,
    explore:
      "Providence, trust, resilience, and wise response in uncertainty; gratitude and prayer practices.",
    projects: [
      "Ages 5–12: Gratitude photo journal & prayer map.",
      "Ages 13–18: Community needs audit & micro-service project.",
    ],
    skills: [
      "Emotional literacy, risk planning, project management.",
      "Journaling & reflective practice.",
    ],
    scripture:
      "Scripture threads: Job 1–14; Isaiah 46; Romans 8:28; 1 Peter 5:6–8.",
  },
  {
    id: "alpha-omega",
    label: "Alpha & Omega",
    icon: <Infinity className="w-5 h-5 text-amber-400" />,
    explore:
      "God's big story across time; patterns in history, hope and purpose in Christ's Kingdom.",
    projects: [
      "Ages 5–12: Family timeline & testimony museum.",
      "Ages 13–18: Primary-source history essay or documentary short.",
    ],
    skills: [
      "Historical inquiry, sourcing, argumentation.",
      "Story-telling & multimedia production.",
    ],
    scripture:
      "Scripture threads: Revelation 1:8; Deuteronomy to Hebrews 12:1,2.",
  },
  {
    id: "in-the-world",
    label: "In The World, Not Of It",
    icon: <Globe className="w-5 h-5 text-purple-400" />,
    explore:
      "Discernment, worldview, civic engagement, and wise use of media and technology.",
    projects: [
      "Ages 5–12: Acts of kindness campaign & reflection.",
      "Ages 13–18: Media analysis + redemptive design proposal.",
    ],
    skills: [
      "Ethics, logic, media literacy / civic process.",
      "Public speaking & persuasive writing.",
    ],
    scripture: "Scripture threads: John 17:14–18; Romans 12:2; Micah 6:8.",
  },
];

export default function KingdomDetailsExploreTheme() {
  return (
    <div className="bg-white w-full py-14">
      <Container>
        <div className="w-full">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-medium text-gray-800 mb-2">
              Explore Themes & Examples
            </h1>
            <p className="text-[#2B3232] text-lg max-w-2xl mx-auto">
              Discover how each theme comes to life in our curriculum. Click on
              any theme below to see what students explore, sample projects, and
              core skills developed.
            </p>
          </div>

          <Accordion
            type="single"
            collapsible
            defaultValue="creation"
            className="space-y-3"
          >
            {themes.map((theme) => (
              <AccordionItem
                key={theme.id}
                value={theme.id}
                className="border border-gray-200 rounded-xl shadow-sm px-5"
              >
                <AccordionTrigger className="hover:no-underline py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center">
                      {theme.icon}
                    </div>
                    <span className="font-medium text-gray-700 text-lg">
                      {theme.label}
                    </span>
                  </div>
                </AccordionTrigger>

                <AccordionContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 border border-gray-200 rounded-lg overflow-hidden mb-3">
                    <div className="p-5 border-b md:border-b-0 md:border-r border-gray-200">
                      <p className="font-semibold text-gray-800 text-base mb-2">
                        What learners explore
                      </p>
                      <p className="text-gray-500 text-base leading-relaxed">
                        {theme.explore}
                      </p>
                    </div>
                    <div className="p-5 border-b md:border-b-0 md:border-r border-gray-200">
                      <p className="font-semibold text-gray-800 text-base mb-2">
                        Sample projects
                      </p>
                      {theme.projects.map((p, i) => (
                        <p
                          key={i}
                          className="text-gray-500 text-base leading-relaxed"
                        >
                          • {p}
                        </p>
                      ))}
                      <button className="inline-flex items-center gap-2 text-xs text-blue-600 border border-blue-200 rounded px-3 py-1.5 hover:bg-blue-50 transition-colors mt-3">
                        <FileSpreadsheet className="w-3.5 h-3.5" /> Download
                        Sample Workbook <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="p-5">
                      <p className="font-semibold text-gray-800 text-lg mb-2">
                        Core skills
                      </p>
                      {theme.skills.map((s, i) => (
                        <p
                          key={i}
                          className="text-gray-500 text-lg leading-relaxed"
                        >
                          • {s}
                        </p>
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm italic pb-2">
                    {theme.scripture}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Container>
    </div>
  );
}
