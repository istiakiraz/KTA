import React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { LucideLogOut, Star } from "lucide-react";
import KtaLogo from "../../assets/Img/kta-logo.svg";
import { Button } from "../ui/button";
import CakeSvg from "../Svg/CakeSvg";
import ClockSvg from "../Svg/ClockSvg";
import TeamSvg from "../Svg/TeamSvg";
import Courses1 from "../../assets/Img/Courses01.png";
import Courses2 from "../../assets/Img/Courses02.png";
import Courses3 from "../../assets/Img/Courses03.png";
import usFlag from "../../assets/Img/United_States_Flag.svg";
import ausFlag from "../../assets/Img/AustraliaFlag.svg";
import { Link } from "react-router-dom";

// fake data
const recommendedData = [
  {
    id: 1,
    category: "Programs",
    title:
      "Structured homeschool enrolment rooted in faith, wisdom, and learning.",
    description:
      "Kingdom Thinkers Academy empowers children ages 5–18 to grow in faith, wisdom...",
    badges: [
      { type: "premium", text: "Premium Program" },
      { type: "esa", text: "ESA Eligible" },
    ],
    rating: { stars: 4.9, reviews: 78 },
    programTitle: "Kingdom Thinkers Academy",
    age: "5-18",
    duration: "10 Weeks",
    image: Courses1,
    countries: ["aus"],
    path: 'kingdom-thinkers-academy-details'
  },
  {
    id: 2,
    category: "Programs",
    title: "Empowering Students Through Faith-Centered, Project Based Learning",
    description:
      "iProject International is an inquiry-driven, mentorship-based program where studen...",
    badges: [
      { type: "premium", text: "Premium Program" },
      { type: "esa", text: "ESA Eligible" },
    ],
    rating: { stars: 4.9, reviews: 78 },
    programTitle: "iProject International",
    age: "5-18",
    duration: "10 Weeks",
    image: Courses2,
    countries: ["aus", "us"],
    path: "iproject-program-details"
  },
  {
    id: 3,
    category: "Programs",
    title: "Personalized tutoring that grows confidence and understanding.",
    description:
      "Faith-driven 1:1 online tuition for ages 5–18 — nurturing confidence, wisdom, and char...",
    badges: [
      { type: "premium", text: "Premium Program" },
      { type: "esa", text: "ESA Eligible" },
    ],
    rating: { stars: 4.9, reviews: 78 },
    programTitle: "Thinkers Academy",
    age: "5-18",
    duration: "10 Weeks",
    image: Courses3,
    countries: ["us"],
  },

  {
    id: 4,
    category: "Courses",
    title: "✏️ The Write Stuff: Mastering Middle School Writing",
    description:
      "In this 20-week self-paced course, students work on writing skills including parts of...",
    badges: [{ type: "popular", text: "Most Popular" }],
    rating: { stars: 4.9, reviews: 45 },
    programTitle: "Thinkers Academy",
    age: "5-18",
    duration: "10 Weeks",
    image: Courses3,
    countries: ["us"],
  },
  {
    id: 5,
    category: "Courses",
    title: "High School Geometry (Second Semester) With a Certified Ma...",
    description:
      "Comprehensive math course covering essential concepts for ages 8-12...",
    badges: [{ type: "popular", text: "Most Popular" }],
    rating: { stars: 4.9, reviews: 45 },
    programTitle: "iProject International",
    age: "5-18",
    duration: "10 Weeks",
    image: Courses1,
    countries: ["aus"],
  },
  {
    id: 6,
    category: "Courses",
    title: "Self Pace Bundle: 5th Grade Science Curriculum (4 Classes..",
    description:
      "Comprehensive math course covering essential concepts for ages 8-12...",
    badges: [{ type: "popular", text: "Most Popular" }],
    rating: { stars: 4.9, reviews: 45 },
    programTitle: "Thinkers Academy",
    age: "5-18",
    duration: "10 Weeks",
    image: Courses2,
    countries: ["aus", "us"],
  },

  {
    id: 7,
    category: "Resources",
    title: "Math with Meaning Worksheets Resource for child",
    subtitle: "Complete curriculum guides for faith-integrated learning",
    description:
      "Downloadable lesson plans that integrate faith with academic learning...",
    badges: [{ type: "free", text: "Resource" }],
    rating: { stars: 4.9, reviews: 102 },
    programTitle: "Thinkers Academy",
    age: "5-18",
    duration: "10 Weeks",
    image: Courses3,
    countries: ["aus"],
  },
  {
    id: 8,
    category: "Resources",
    title: "Math with Meaning Worksheets Resource for child",
    subtitle: "Complete curriculum guides for faith-integrated learning",
    description:
      "Downloadable lesson plans that integrate faith with academic learning...",
    badges: [{ type: "free", text: " Resource" }],
    rating: { stars: 4.9, reviews: 102 },
    programTitle: "Thinkers Academy",
    age: "5-18",
    duration: "10 Weeks",
    image: Courses2,
    countries: ["aus", "us"],
  },
  {
    id: 9,
    category: "Resources",
    title: "Math with Meaning Worksheets Resource for child",
    subtitle: "Complete curriculum guides for faith-integrated learning",
    description:
      "Downloadable lesson plans that integrate faith with academic learning...",
    badges: [{ type: "free", text: "Resource" }],
    rating: { stars: 4.9, reviews: 102 },
    programTitle: "Thinkers Academy",
    age: "5-18",
    duration: "10 Weeks",
    image: Courses1,
    countries: ["us"],
  },
];

//  ui helpers
const categories = ["Programs", "Courses", "Resources"];

const badgeStyles = {
  premium: "bg-purple-100 text-purple-800",
  esa: "bg-green-100 text-green-800",
  popular: "bg-blue-100 text-blue-800",
  new: "bg-orange-100 text-orange-800",
  free: "bg-green-100 text-green-800",
};

export default function Recommended() {
  const getDataForCategory = (category) =>
    recommendedData.filter((item) => item.category === category);

  return (
    <div>
      <h3 className="text-3xl mb-2 font-medium">Recommended for Sarah</h3>
      <p className="text-gray-600">
        Personalized learning content based on age and interests
      </p>

      <Tabs
        defaultValue="Programs"
        className="w-full border border-gray-200 rounded-2xl my-10 p-8"
      >
        {/* Tabs */}
        <TabsList className="h-14 px-2 bg-gray-200 py-2 rounded-md mb-6">
          {categories.map((cat) => (
            <TabsTrigger
              key={cat}
              value={cat}
              className="px-6 py-3 text-sm font-medium cursor-pointer data-[state=active]:bg-white"
            >
              {cat}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Tab Content */}
        {categories.map((cat) => (
          <TabsContent key={cat} value={cat} className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {getDataForCategory(cat).map((item) => {
                return (
                  <div
                    key={item.id}
                    className="bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col hover:shadow-lg transition"
                  >
                    {/* Image */}
                    <div className="h-62 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex flex-col flex-1 p-5">
                      <div className="flex items-center justify-between">
                        {/* Badges */}
                        <div className="flex flex-wrap gap-2 mb-3">
                          {item.badges.map((badge, i) => (
                            <span
                              key={i}
                              className={`px-2 py-1 rounded-xl text-xs font-medium ${
                                badgeStyles[badge.type]
                              }`}
                            >
                              {badge.text}
                            </span>
                          ))}
                        </div>

                        {/* Rating */}
                        <div className="flex items-center gap-2 mb-3">
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          <span className="font-semibold">
                            {item.rating.stars}
                          </span>
                          <span className="text-sm text-gray-500">
                            ({item.rating.reviews})
                          </span>
                        </div>
                      </div>

                      {/* Title */}

                      <h3 className="text-lg font-semibold">{item.title}</h3>

                      {/* Subtitle */}

                      {/* Description */}
                      <p className="text-sm text-gray-600 flex-1 mb-4">
                        {item.description}
                      </p>

                      {/* Program Name */}
                      {item.programTitle && (
                        <div className="flex mb-4 items-center  gap-2">
                          <img
                            className="rounded-full border object-cover w-8 h-8"
                            src={KtaLogo}
                            alt="logo"
                          />
                          <p className=" text-lg ">{item.programTitle}</p>
                        </div>
                      )}

                      {/* Details */}
                      <div className=" flex items-center justify-between pt-3">
                        <p className="flex text-sm  gap-2">
                          {" "}
                          <CakeSvg /> <span>Ages: {item.age}</span>
                        </p>
                        <p className="flex text-sm  gap-2">
                          {" "}
                          <ClockSvg /> <span>{item.duration}</span>
                        </p>
                        <p className="flex text-sm  gap-2">
                          {" "}
                          <TeamSvg /> <span>Team</span>
                        </p>
                      </div>

                      <div className="flex items-center mt-6 justify-between">
                        <div className="flex items-center gap-2">
                          {item.countries.map((country) => {
                            return (
                              <div key={country}>
                                {country === "aus" ? (
                                  <span className="flex items-center bg-gray-200 rounded-2xl p-1 px-2 w-fit text-xs gap-2">
                                    {" "}
                                    <img
                                      className="rounded-full w-6 h-6 object-cover"
                                      src={ausFlag}
                                      alt="aus flag"
                                    />{" "}
                                    AUS
                                  </span>
                                ) : (
                                  <span className="flex items-center bg-gray-200 px-2 rounded-2xl p-1 w-fit text-xs gap-2">
                                    {" "}
                                    <img
                                      className="rounded-full w-6 h-6 object-cover"
                                      src={usFlag}
                                      alt="aus flag"
                                    />{" "}
                                    US
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {/* Button */}
                        <Link to={`/parent/${item?.path}`}>
                          <Button className="w-fit  cursor-pointer  ">
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
