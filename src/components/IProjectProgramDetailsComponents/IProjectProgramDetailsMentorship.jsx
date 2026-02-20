import React from "react";
import Container from "../Common/Container";
import { CircleCheck } from "lucide-react";
import group from "../../assets/Img/groupImage.png";

const mentorshipFeatures = {
  title: "Personal Mentorship & Global Community",
  description:
    "Experience personalized guidance from qualified Christian educators who mentor, not just instruct. Connect with peers from around the world in The Hive — our collaborative learning hub.",
  features: [
    {
      id: 1,
      text: "One-on-one mentorship sessions",
      available: true,
    },
    {
      id: 2,
      text: "The Hive: peer collaboration space",
      available: false,
    },
    {
      id: 3,
      text: "Mini project collaborations",
      available: false,
    },
    {
      id: 4,
      text: "Global community of learners",
      available: false,
    },
    {
      id: 5,
      text: "Group class offerings",
      available: false,
    },
  ],
};

export default function IProjectProgramDetailsMentorship() {
  return (
    <div className="bg-white py-14 w-full">
      <Container>
        <div className="flex items-center gap-14 justify-between">
          <div className="">
            <h2 className="text-4xl max-w-2xl leading-12 font-semibold text-gray-800 mb-4">
              {mentorshipFeatures?.title}
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl leading-relaxed">
              {mentorshipFeatures?.description}
            </p>

            <ul className="space-y-3 mt-6">
              {mentorshipFeatures?.features?.map((feature, index) => (
                <li
                  key={index}
                  className="list-none flex items-center gap-3 text-[#2B3232] text-lg"
                >
                  <span>
                    <CircleCheck className="text-green-600" />{" "}
                  </span>
                  <span>{feature?.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="w-100 aspect-square rounded-xl overflow-hidden">
              <img
                src={group}
                alt="IProject"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
