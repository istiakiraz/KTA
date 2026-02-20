import React from "react";
import TopLearingProgressBanner from "../../../components/ViewMyChildLessonComponents/TopLearingProgressBanner";
import TextNoteBlocks from "../../../components/LearningProgressBlocksComponents/TextNoteBlocks";
import BibleConnectionBlocks from "../../../components/LearningProgressBlocksComponents/BibleConnectionBlocks";
import ReflectionResponseBlock from "../../../components/LearningProgressBlocksComponents/ReflectionResponseBlock";
import VideoBlock from "../../../components/LearningProgressBlocksComponents/VideoBlock";
import ResearchLinkBlock from "../../../components/LearningProgressBlocksComponents/ResearchLinkBlock";
import TaskSubmissionBlock from "../../../components/LearningProgressBlocksComponents/TaskSubmissionBlock";
import ProjectMilestonesBlock from "../../../components/LearningProgressBlocksComponents/ProjectMilestonesBlock";
import OpenEndedQuestionsBlock from "../../../components/LearningProgressBlocksComponents/OpenEndedQuestionsBlock";
import FamilyDiscussionBlock from "../../../components/LearningProgressBlocksComponents/FamilyDiscussionBlock";
import ChecklistBlock from "../../../components/LearningProgressBlocksComponents/ChecklistBlock";
import VocabularyWordBlock from "../../../components/LearningProgressBlocksComponents/VocabularyWordBlock";
import SelfAssessmentBlock from "../../../components/LearningProgressBlocksComponents/SelfAssesmentBlock";

export default function LearningProgressBlocks() {
  return (
    <div className="space-y-8">
      <TopLearingProgressBanner />
      <div className="space-y-8 my-14">
        <TextNoteBlocks />
        <BibleConnectionBlocks />
        <ReflectionResponseBlock />
        <VideoBlock />
        <ResearchLinkBlock />
        <TaskSubmissionBlock />
        <ProjectMilestonesBlock />
        <OpenEndedQuestionsBlock />
        <ChecklistBlock />
        <FamilyDiscussionBlock />
        <SelfAssessmentBlock/>
        <VocabularyWordBlock/>
      </div>
    </div>
  );
}
