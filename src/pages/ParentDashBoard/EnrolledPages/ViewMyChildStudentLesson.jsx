import React from "react";
import TopLearingProgressBanner from "../../../components/ViewMyChildLessonComponents/TopLearingProgressBanner";
import ChildLessonsProgressDetails from "../../../components/ViewMyChildLessonComponents/ChildLessonsProgressDetails";

export default function ViewMyChildStudentLesson() {
  return (
    <div className="w-full bg-white">
      <TopLearingProgressBanner />
      <ChildLessonsProgressDetails/>
    </div>
  );
}
