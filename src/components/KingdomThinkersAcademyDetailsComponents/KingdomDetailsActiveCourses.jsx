import React from "react";
import Container from "../Common/Container";
import { Users, Clock, Baby, Coins } from "lucide-react";
import image1 from "../../assets/Img/Courses03.png";
import image2 from "../../assets/Img/ResourcesImg3.png";
import image3 from "../../assets/Img/ResourcesImg4.png";

const courses = [
  {
    id: 1,
    image: image1,
    title: "Made In His Image: Exploring God's Design in Science",
    description:
      "Discover how God's creative design is reflected in the natural world through hands-on science experiments and biblical reflection.",
    ages: "9–12",
    weeks: "10 weeks",
    type: "Group",
    tokens: 123,
    price: "$299",
  },
  {
    id: 2,
    image: image2,
    title: "Creation: Stewardship & Environmental Science",
    description:
      "Learn about God's creation and our role as stewards through ecology, conservation, and environmental studies.",
    ages: "5–17",
    weeks: "10 weeks",
    type: "Group",
    tokens: 123,
    price: "$299",
  },
  {
    id: 3,
    image: image3,
    title: "In His Hands: Resilience Through History",
    description:
      "Explore stories of faith and perseverance throughout history, learning how God's providence guides His people.",
    ages: "14–16",
    weeks: "10 weeks",
    type: "Group",
    tokens: 123,
    price: "$299",
  },
  {
    id: 4,
    image: image1,
    title: "Alpha & Omega: Biblical Timeline & World History",
    description:
      "Journey through God's redemptive story from creation to eternity, connecting biblical events with world history.",
    ages: "9–12",
    weeks: "10 weeks",
    type: "Group",
    tokens: 123,
    price: "$299",
  },
  {
    id: 5,
    image: image2,
    title: "In The World: Christian Ethics & Civic Engagement",
    description:
      "Develop discernment and wisdom for engaging with culture, media, and civic life from a biblical worldview.",
    ages: "9–12",
    weeks: "10 weeks",
    type: "Group",
    tokens: 123,
    price: "$299",
  },
  {
    id: 6,
    image: image3,
    title: "Made In His Image: Character Formation for Young Learners",
    description:
      "Introduction to Christian character and identity for younger students through stories, art, and creative play.",
    ages: "9–12",
    weeks: "10 weeks",
    type: "Group",
    tokens: 123,
    price: "$299",
  },
];

export default function KingdomDetailsActiveCourses() {
  return (
    <div className="w-full bg-white py-14">
      <Container>
        <div className="">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-medium text-gray-900 mb-2 max-w-2xl mx-auto leading-14">
              Active Courses – Enroll Your Child in a 10-Week Learning Cycle
            </h1>
            <p className="text-[##2B3232] text-lg">
              Choose from our current offerings across all five themes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-xl overflow-hidden border border-[#C4CDD5]"
              >
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-60 object-cover"
                />
                <div className="p-6">
                  <h3 className="font-bold text-gray-900 text-xl mb-2 leading-snug">
                    {course.title}
                  </h3>
                  <p className="text-[#2B3232] text-lg leading-relaxed mb-3">
                    {course.description}
                  </p>
                  <div className="flex items-center gap-3 text-base text-Primary mb-4">
                    <span className="flex items-center gap-1">
                      <Baby className="w-3.5 h-3.5" /> Ages: {course.ages}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {course.weeks}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" /> {course.type}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-8">
                    <div>
                      <p className="text-base font-medium text-gray-700 flex items-center gap-1">
                        <Coins className="w-3.5 h-3.5 text-yellow-400" />{" "}
                        {course.tokens} tokens
                      </p>
                      <p className="text-base text-gray-400">{course.price}</p>
                    </div>
                    <button className="bg-gray-900 text-white text-base font-medium px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
                      Enroll Now
                    </button>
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
