import React from "react";
import Container from "../Common/Container";
import { Calendar, Check, Clock, CloudUpload } from "lucide-react";
import LefSVG from "@/components/Svg/LefSVG";

const sessions = [
  {
    title: "Student next support session starts at",
    time: "4:00pm",
    countdown: "Session in 2h 14m",
  },
];

const homeworkFiles = [
  { name: "Week-5-Homework.pdf" },
  { name: "Week-5-Homework.pdf" },
];

const feedback = {
  message:
    "I really enjoyed the video lesson on Faith & History! I have a few questions about the Reformation period. Also, I found the worksheet challenging but in a good way. I'm particularly confused about question 5 and 7. Looking forward to discussing it today!",
};

const tests = [
  {
    title: "Math Test - Chapter 5",
    due: "Due: Dec 31, 2025",
    topics: "Multiplication and division",
    priority: "High",
  },
  {
    title: "Math Test - Chapter 5",
    due: "Due: Dec 31, 2025",
    topics: "Multiplication and division",
    priority: "Medium",
  },
];

const checkIn = {
  title: "Heart & Head Check-In Insight",
  subtitle: "your child completed this check-in after their session.",
  options: [
    { text: "Feeling overwhelmed by schoolwork", checked: true },
    { text: "Mostly okay, just need some help", checked: false },
    { text: "Feeling confident and ready to stretch", checked: false },
  ],
  feedback: {
    title: "Student’s Written Note",
    message:
      "I really enjoyed the video lesson on Faith & History! I have a few questions about the Reformation period. Also, I found the worksheet challenging but in a good way. I'm particularly confused about question 5 and 7. Looking forward to discussing it today!",
  },
};

const supportSteps = [
  {
    number: 1,
    title: "Connect",
    duration: "5 min",
    description:
      "We start each session by checking in with you. This is your time to share how your week is going, what's on your mind, and what you'd like help with today.",
  },
  {
    number: 2,
    title: "Clarify",
    duration: "10 min",
    description:
      "Together, we'll look at what's challenging you. We'll identify the specific areas where you need support and create a clear plan for our time together.",
  },
  {
    number: 3,
    title: "Coach",
    duration: "10 min",
    description:
      "This is where we dig in! Your mentor will work alongside you, helping you tackle those concepts, work through problems, and build your confidence.",
  },
  {
    number: 4,
    title: "Confidence & Calling",
    duration: "10 min",
    description:
      "We finish by celebrating what you've learned and accomplished. We'll also plan ahead for your next session and any homework or practice to do.",
  },
];

const previousBookings = [
  {
    teacher: "Leslie Alexander",
    date: "16 Dec 2025",
    status: "Completed",
    avatar: "🧑‍🏫",
  },
  {
    teacher: "Leslie Alexander",
    date: "16 Dec 2025",
    status: "Completed",
    avatar: "🧑‍🏫",
  },
];

export default function ThinkersAcademyDetails() {
  return (
    <div className="w-full bg-white p-8">
      <Container>
        <div className="w-full grid grid-cols-12 gap-8">
          {/* left content */}
          <div className="col-span-8 w-full space-y-7">
            {/* upcoming section */}
            <div className="p-8 rounded-4xl border border-[#DFE3E8]">
              <h2 className="text-base text-[#6A7282] mb-2">Today with KTA+</h2>
              <h1 className="text-xl font-semibold text-gray-900">
                Upcoming Sessions
              </h1>
              {/* Session Card */}
              <div>
                <p className="text-base text-[#364153] my-1.5">
                  {sessions[0].title}{" "}
                  <span className="text-green-600 font-medium">
                    {sessions[0].time}
                  </span>
                </p>
                <p className=" text-[#4A5565] flex items-center">
                  <span className="mr-1">
                    <Clock className="size-4" />
                  </span>{" "}
                  {sessions[0].countdown}
                </p>
              </div>
            </div>

            {/* Student Submissions */}
            <div className="p-8 rounded-4xl border border-[#DFE3E8]">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                Student Submissions & Feedback
              </h2>

              <div className="p-6 rounded-3xl border border-[#DFE3E8]">
                <h3 className="text-lg font-medium text-gray-Text mb-3">
                  Homework Uploads
                </h3>
                <div className="space-y-3">
                  {homeworkFiles.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center bg-gray-50  border border-[#DFE3E8] rounded-xl p-3"
                    >
                      <span className="text-[#637381] mr-2">
                        <CloudUpload />
                      </span>
                      <span className="text-base text-[#637381]">
                        {file.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* What They're Stuck On */}
            <div className="p-8 rounded-4xl border border-[#DFE3E8]">
              <h2 className="text-lg font-medium text-[#637381] mb-3">
                What They're Stuck On
              </h2>
              <div className="bg-[#F9FAFBE5] p-6 rounded-3xl border border-[#DFE3E8]">
                <p className="text-base text-gray-600 leading-relaxed">
                  {feedback.message}
                </p>
              </div>
            </div>

            {/* Upcoming Tests */}
            <div className="p-8 rounded-4xl border border-[#DFE3E8]">
              <h2 className="text-lg font-medium text-Text mb-3">
                Upcoming Tests & Assignments
              </h2>

              <div className="space-y-6">
                {tests.map((test, index) => (
                  <div
                    key={index}
                    className="bg-[#F9FAFBCC] rounded-lg p-6 border border-[#DFE3E8]"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-medium text-Text">
                        {test.title}
                      </h3>
                      <span
                        className={`text-base px-4 py-1 rounded-4xl ${
                          test.priority === "High"
                            ? "bg-red-100 text-[#C10007] border border-[#C10007]"
                            : "bg-yellow-100 text-[#A65F00] border border-[#A65F00]"
                        }`}
                      >
                        {test.priority}
                      </span>
                    </div>
                    <p className="text-base text-gray-500 mb-1 flex items-center">
                      <span className="mr-1">
                        <Calendar className="size-4" />
                      </span>{" "}
                      {test.due}
                    </p>
                    <p className="text-base text-gray-600">{test.topics}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Heart & Head Check-In */}
            <div className="p-8 rounded-4xl border border-[#DFE3E8]">
              <h2 className="text-lg font-medium text-Text mb-2">
                {checkIn.title}
              </h2>
              <div className="">
                <p className="text-base text-gray-600 mb-4">
                  {checkIn.subtitle}
                </p>
                <h3 className="text-lg font-medium text-Text mb-3 mt-6">
                  Student's Selected Options (Checkrox List)
                </h3>
                {checkIn.options.map((option, index) => (
                  <label
                    key={index}
                    className="flex items-center gap-2 mb-3 cursor-pointer"
                  >
                    {/* <input
                        type="checkbox"
                        checked={option.checked}
                        readOnly
                        className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500 "
                      /> */}
                    <div
                      className={`border w-5 h-5 rounded flex items-center justify-center ${option.checked ? "border-[#15B55D] bg-[#15B55D]" : "border-[#C4CDD5] bg-white"}`}
                    >
                      {option.checked && (
                        <Check className={"text-white size-4"} />
                      )}
                    </div>
                    <span className="ml-2 text-base text-[#364153]">
                      {option.text}
                    </span>
                  </label>
                ))}
              </div>

              <div className="bg-[#F9FAFBE5] p-6 mt-6 rounded-3xl border border-[#DFE3E8]">
                <h2 className="text-lg font-medium text-[#637381] mb-3">
                  Student’s Written Note
                </h2>
                <p className="text-base text-gray-600 leading-relaxed">
                  {checkIn?.feedback?.message}
                </p>
              </div>
            </div>
          </div>

          {/* right content */}
          <div className="col-span-4 w-full h-fit ">
            {/* Teacher Support Plan Section */}
            <div className="mb-8 w-full p-8 rounded-4xl border border-[#DFE3E8]">
              <h1 className="text-xl font-medium text-Text mb-4">
                Teacher Support Plan
              </h1>

              <div className="space-y-4">
                {supportSteps.map((step) => (
                  <div
                    key={step.number}
                    className="bg-[#F9FAFB] p-5 rounded-3xl"
                  >
                    <h2 className="text-lg font-medium text-gray-900 mb-2">
                      {step.number}. {step.title}{" "}
                      <span className="text-gray-500 font-normal">
                        ({step.duration})
                      </span>
                    </h2>
                    <p className="text-base text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Previous Session Booking Section */}
            <div className="w-full p-8 rounded-4xl border border-[#DFE3E8]">
              <h2 className="text-xl font-medium text-Text mb-4">
                Previous Session Booking with This Teacher
              </h2>

              <div className="space-y-6">
                {previousBookings.map((booking, index) => (
                  <div
                    key={index}
                    className="bg-[#FAFBFC] border border-[#FAFBFC] rounded-lg p-6"
                  >
                    <div className="flex items-start gap-12 mb-3">
                      <div className="w-6 h-6 text-green-500">
                        <LefSVG />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-base font-semibold text-gray-900">
                          {booking.teacher}
                        </h3>
                        <p className="text-base text-gray-600">
                          {booking.date} ·{" "}
                          <span className="text-green-600">
                            {booking.status}
                          </span>
                        </p>

                        <button className="w-full mt-4 bg-white text-center text-base text-gray-700 py-2 border border-gray-300 rounded-3xl hover:bg-gray-50 transition-colors">
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
