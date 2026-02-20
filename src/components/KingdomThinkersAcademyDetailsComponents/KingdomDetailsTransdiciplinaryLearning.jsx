import React, { useRef, useState } from "react";
import {
  Link2,
  RefreshCw,
  Sprout,
  BookOpen,
  Play,
  ChevronRight,
  LeafyGreen,
} from "lucide-react";
import demoVideo from "@/assets/videos/demoVideo.mp4";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Container from "../Common/Container";

const items = [
  {
    id: "item-1",
    icon: <LeafyGreen />,
    iconBg: "bg-teal-100",
    iconColor: "text-teal-600",
    title: "Learning That Connects Everything Back to God",
    content:
      "Through transdisciplinary learning, students explore big questions and authentic projects that blend English, mathematics, science, history, arts, and biblical studies. Every learning journey reveals how all truth is connected in Christ, deepening both understanding and faith.",
    tags: null,
  },
  {
    id: "item-2",
    icon: <RefreshCw />,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    title: "The Kingdom Inquiry Cycle",
    content:
      "Our custom Kingdom Inquiry Cycle — Wonder, Seek, Discover, Connect, Share, Grow — guides learners to explore, reflect, and create with intention. This cycle helps students move from curiosity to mastery while nurturing wisdom, compassion, and Kingdom purpose.",
    tags: ["Wonder", "Seek", "Discover", "Connect", "Share", "Grow"],
  },
  {
    id: "item-3",
    icon: <Sprout />,
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    title: "Formation Over Information",
    content:
      "We believe education is about formation, not just information. Transdisciplinary learning at KTA equips students to think critically, act compassionately, and apply biblical truth in every context — preparing them to influence culture and creation with confidence and grace.",
    tags: null,
  },
  {
    id: "item-4",
    icon: <BookOpen />,
    iconBg: "bg-orange-100",
    iconColor: "text-orange-500",
    title: "Purposeful Integration of Disciplines",
    content:
      "Rather than separating knowledge into isolated subjects, KTA designs learning experiences that connect ideas across disciplines, helping students discover truth through real-world, purpose-driven inquiry.",
    tags: null,
  },
];

export default function KingdomDetailsTransdiciplinaryLearning() {
  const [isPlaying, setIsPlaying] = useState(false);
  const iframeRef = useRef(null);

  return (
    <div className="w-full py-14 bg-white">
      <Container>
        <div iv className="">
          {/* Top: heading + video side by side */}
          <div className="flex flex-col md:flex-row gap-10 lg:gap-16 mb-12 items-start">
            {/* Left: text */}
            <div className="flex-1">
              <p className="text-[#2B3232B2] text-base mb-2 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400 inline-block" />
                Our Pedagogical Approach
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-Primary mb-4 leading-tight">
                Transdisciplinary Learning
              </h2>
              <p className="text-[#2B3232] text-base leading-relaxed">
                A Pedagogical Approach Rooted in Purpose at Kingdom Thinkers
                Academy, transdisciplinary learning is more than a teaching
                method — it's a way of seeing God's world as an integrated
                whole.
              </p>
            </div>

            {/* Right: video thumbnail */}

            <div className="lg:w-120 w-full relative group">
              <div className="rounded-3xl overflow-hidden shadow-2xl relative aspect-video">
                <video
                  ref={iframeRef}
                  className="w-full h-full object-cover"
                  onClick={() => {
                    if (iframeRef.current) {
                      if (isPlaying) {
                        iframeRef.current.pause();
                        setIsPlaying(false);
                      } else {
                        iframeRef.current.play();
                        setIsPlaying(true);
                      }
                    }
                  }}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                >
                  <source src={demoVideo} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {/* Custom Play Button Overlay */}
                {!isPlaying && (
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <button
                      onClick={() => {
                        if (iframeRef.current) {
                          iframeRef.current.play();
                          setIsPlaying(true);
                        }
                      }}
                      className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center ring-2 ring-white/50 hover:scale-110 transition-transform cursor-pointer"
                    >
                      <Play className="w-8 h-8 text-white fill-current" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Accordion */}
          <Accordion
            type="multiple"
            defaultValue={["item-1"]}
            className="space-y-3"
          >
            {items.map(
              ({ id, icon, iconBg, iconColor, title, content, tags }) => (
                <AccordionItem
                  key={id}
                  value={id}
                  className="border border-gray-100 rounded-2xl px-5 bg-white overflow-hidden"
                >
                  <AccordionTrigger className="flex items-center gap-3 py-4 hover:no-underline">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-9 h-9 rounded-lg ${iconBg} flex items-center justify-center shrink-0`}
                      >
                        <span className={`${iconColor}`} strokeWidth={1.8}>
                          {icon}
                        </span>
                      </div>
                      <span className="text-[#1a2744] font-semibold text-sm md:text-base lg:text-lg">
                        {title}
                      </span>
                    </div>
                  </AccordionTrigger>

                  <AccordionContent className="pb-5 pt-1">
                    <p className="text-gray-500 text-base leading-relaxed mb-3">
                      {content}
                    </p>
                    {tags && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {tags.map((tag, i) => (
                          <span
                            key={i}
                            className="flex items-center gap-1 text-sm text-gray-500 bg-gray-50 border border-gray-100 rounded-full px-3 py-1"
                          >
                            {tag}
                            {i < tags.length - 1 && (
                              <ChevronRight className="w-3 h-3 text-gray-300" />
                            )}
                          </span>
                        ))}
                      </div>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ),
            )}
          </Accordion>
        </div>
      </Container>
    </div>
  );
}
