import React from "react";
import Container from "../Common/Container";
import { MoreVertical, Pencil, PencilLine } from "lucide-react";
import LefSVG from "./../../components/Svg/LefSVG";
import { Link } from "react-router-dom";

const learners = [
  {
    id: 1,
    name: "Sarah Jones",
    age: 12,
    grade: 11,
    avatar: <LefSVG />,
    avatarBg: "bg-orange-100",
    subjects: ["Math", "Math", "Science", "STEM"],
  },
  {
    id: 2,
    name: "Emma Wallace",
    age: 9,
    grade: 8,
    avatar: <LefSVG />,
    avatarBg: "bg-blue-100",
    subjects: ["Math", "Math", "Science", "STEM"],
  },
];

export default function ParentManageLearners() {
  return (
    <div className="bg-white w-full">
      <Container>
        <div className="p-8 rounded-3xl border border-[#C4CDD5]">
          <div className="w-full">
            {/* Header Section */}

            <div className="mb-8">
              <h1 className="text-3xl font-semibold text-gray-900 mb-2">
                Manage Learners
              </h1>
              <p className="text-gray-600">
                Edit your children's profiles, login access, and community
                visibility.
              </p>
            </div>

            {/* Learners List */}
            <div className="space-y-4">
              {learners.map((learner) => (
                <div
                  key={learner.id}
                  className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow duration-200"
                >
                  <div className="flex items-center justify-between">
                    {/* Left Section - Avatar and Info */}
                    <div className="flex items-center gap-4">
                      {/* Avatar */}
                      <div
                        className={`${learner.avatarBg} w-16 h-16 bg-white rounded-full flex items-center justify-center p-3 text-green-500`}
                      >
                        {learner.avatar}
                      </div>

                      {/* Name and Details */}
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {learner.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          Age {learner.age} • Grade {learner.grade}
                        </p>
                      </div>
                    </div>

                    {/* Right Section - Subjects and Actions */}
                    <div className="flex items-center gap-10">
                      {/* Subjects Tags */}
                      <div className="flex gap-3">
                        {learner.subjects.map((subject, index) => (
                          <span
                            key={index}
                            className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-lg font-medium"
                          >
                            {subject}
                          </span>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-1">
                        <Link to={'/parent/edit-learner'} className="p-2 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors">
                          <PencilLine className="w-5 h-5 text-blue-500" />
                        </Link>
                        <button className="p-2 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors">
                          <MoreVertical className="w-5 h-5 text-gray-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
