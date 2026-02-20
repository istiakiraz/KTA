import React from "react";
import { Heart, Leaf, HandHeart, Shield, Infinity } from "lucide-react";
import Container from "../Common/Container";

const themes = [
  {
    id: 1,
    icon: Heart,
    iconBg: "from-pink-500 to-rose-500",
    title: "Made In His Image ™",
    description:
      "Identity, dignity, vocation under God; Christ-like character and relationships.",
  },
  {
    id: 2,
    icon: Leaf,
    iconBg: "from-emerald-400 to-teal-500",
    title: "Creation ™",
    description:
      "Wonder, science, and stewardship studying God's world with care and curiosity.",
  },
  {
    id: 3,
    icon: HandHeart,
    iconBg: "from-sky-400 to-blue-500",
    title: "In His Hands ™",
    description:
      "Providence, trust, and resilience seeing God's care and responding with wisdom.",
  },
  {
    id: 4,
    icon: Infinity,
    iconBg: "from-orange-400 to-amber-500",
    title: "Alpha & Omega ™",
    description:
      "God's big story across time learning from history's patterns with hope.",
  },
  {
    id: 5,
    icon: Shield,
    iconBg: "from-violet-500 to-purple-600",
    title: "In The World, Not Of It ™",
    description: "Discernment and wise engagement with culture and civic life.",
  },
];

export default function KingdomDetailsThemeFramework() {
  const topRow = themes.slice(0, 3);
  const bottomRow = themes.slice(3, 5);

  return (
    <div className="w-full bg-white pt-10 pb-16">
      <Container>
        <div className="">
          {/* Header */}
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-[40px] medium text-Primary mb-4 tracking-tight">
              The 5 Theme Framework{" "}
              <sup className="text-2xl font-normal text-gray-400">™</sup>
            </h2>
            <p className="text-gray-600 text-base leading-relaxed max-w-4xl  mx-auto">
              A unifying lens for faith, wisdom, and learning across ages 5 —
              18.
              <br />
              The Five-Theme Model forms the foundation of Kingdom Thinkers
              Academy. Each 10-week cycle explores timeless truths and
              real-world applications through guided projects, Scripture, and
              reflection.
            </p>
          </div>

          {/* Top Row — 3 cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mb-9">
            {topRow.map(({ id, icon: Icon, iconBg, title, description }) => (
              <div
                key={id}
                className="bg-white rounded-2xl border border-[#DFE3E8] shadow-sm hover:shadow-md transition-shadow duration-300 p-8 flex flex-col items-center text-center gap-4"
              >
                <div
                  className={`w-16 h-16 rounded-2xl bg-linear-to-br ${iconBg} flex items-center justify-center shadow-lg`}
                >
                  <Icon className="w-8 h-8 text-white" strokeWidth={1.8} />
                </div>
                <h3 className="text-[#1a2744] font-bold text-xl leading-snug">
                  {title}
                </h3>
                <p className="text-gray-500 text-base leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Row — 2 cards centered */}
          <div className="flex flex-col sm:flex-row justify-center gap-7">
            {bottomRow.map(({ id, icon: Icon, iconBg, title, description }) => (
              <div
                key={id}
                className="w-full sm:w-[calc(33.333%-10px)] bg-white rounded-2xl border border-[#DFE3E8] shadow-sm hover:shadow-md transition-shadow duration-300 p-8 flex flex-col items-center text-center gap-4"
              >
                <div
                  className={`w-16 h-16 rounded-2xl bg-linear-to-br ${iconBg} flex items-center justify-center shadow-lg`}
                >
                  <Icon className="w-8 h-8 text-white" strokeWidth={1.8} />
                </div>
                <h3 className="text-[#1a2744] font-bold text-xl leading-snug">
                  {title}
                </h3>
                <p className="text-gray-500 text-base leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
