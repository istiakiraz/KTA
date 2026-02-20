import React from "react";
import Container from "../Common/Container";
import { ArrowLeftToLine } from "lucide-react";
import useGetMyChildAllLessonsQuery from "../../hooks/ParentDashboardEnrollmentHooks/useGetMyChildAllLessonsQuery";
import { Link, useNavigate } from "react-router-dom";

export default function ChildLessonsProgressDetails() {
  const { lessons } = useGetMyChildAllLessonsQuery();
  const navigate = useNavigate();
  return (
    <div className="w-full bg-white p-8">
      <Container>
        {/* back & progress status */}
        <div className="mt-8">
          <div className="w-full flex items-center gap-6 justify-between">
            <button type="button" onClick={() => navigate(-1)} className="py-2 px-3 text-Text border border-[#DFE3E8] rounded-xl text-lg flex items-center gap-3 cursor-pointer hover:bg-[#DFE3E8] duration-300">
              <p>
                <ArrowLeftToLine />
              </p>
              <p>Back</p>
            </button>

            <p className="text-lg text-Text">
              Week <span>1</span> of <span>10</span>
            </p>
          </div>

          <div className="bg-[#E3F9F6] mt-12 p-6 rounded-3xl border border-[#C9F0EB]">
            <div className="w-full flex items-start justify-between gap-6">
              <div>
                <h2 className="text-[28px] font-medium text-black leading-[140%] mb-1">
                  Week 1: Light & Vision: How We See God's World
                </h2>
                <p className="text-xl text-[#454F5B] leading-[150%]">
                  Explore how communities function under rules and leadership
                </p>
              </div>

              <p className="text-[#00AF58] py-1.5 px-4 rounded-[32px] bg-[#E0FFF0] w-fit">
                In Progress
              </p>
            </div>

            <p className="my-4 text-xl text-[#637381]">
              {" "}
              <span>1 Dec - 7 Dec </span> • <span> 9 lessons</span>{" "}
            </p>

            <div>
              <div className="text-lg flex items-center justify-between text-Text mb-3">
                <p>Complete Lessons</p>
                <p>33%</p>
              </div>

              <div className="relative w-full h-2 rounded-xl bg-[#C9F0EB]">
                <div
                  className="h-2 bg-[#00AF58] rounded-2xl"
                  style={{ width: "33%" }}
                />
              </div>
            </div>
          </div>
        </div>
         

         {/* all lessons */}
        <div className="w-full mx-auto mt-10 space-y-8 pb-20">
          {lessons.map((lesson) => (
            <div
              key={lesson.id}
              className="bg-white rounded-lg shadow-sm border border-[#DFE3E8] p-6 flex items-center justify-between hover:shadow-sm transition-shadow"
            >
              <div className="flex items-center gap-6">
                <div
                  className={`${lesson.color} w-14 h-14 text-xl font-medium rounded-full flex items-center justify-center text-white`}
                >
                  L{lesson.id}
                </div>
                <div>
                  <h3 className="text-xl font-medium text-Text">
                    Lesson {lesson.id}: {lesson.title}
                  </h3>
                  <p className="text-[#637381] text-lg mt-0.5">
                    {lesson.description}
                  </p>
                  <p className="text-[#637381] text-lg mt-0.5">{lesson.blocks}</p>
                </div>
              </div>
              <Link to={"/parent/learning-progress-blocks"} className="bg-[#A8DADC] hover:bg-[#3bd2d7] text-black text-lg px-6 py-3 rounded-xl font-medium transition-colors cursor-pointer duration-300">
                View Lesson Activity
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
