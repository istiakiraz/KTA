import React from 'react'
import TopLearingProgressBanner from '../../../components/ViewMyChildLessonComponents/TopLearingProgressBanner'
import ThinkersLearningDetailsTopSection from '../../../components/ThinkersAcademyProgressComponents/ThinkersLearningDetailsTopSection'
import ThinkersAcademyDetails from '../../../components/ThinkersAcademyProgressComponents/ThinkersAcademyDetails'

export default function ThinkersAcademyLearningProgress() {
  return (
    <div>
      <TopLearingProgressBanner/>
      <ThinkersLearningDetailsTopSection/>
      <ThinkersAcademyDetails/>
    </div>
  )
}
