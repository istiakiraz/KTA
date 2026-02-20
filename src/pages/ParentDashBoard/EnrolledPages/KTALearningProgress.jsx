
import LearningDetailSection from '@/components/MyChildLearningProgressComponents/LearningDetailSection'
import LearningProgramSummary from '@/components/MyChildLearningProgressComponents/LearningProgramSummary'
import ModuleSection from '../../../components/MyChildLearningProgressComponents/ModuleSection'

export default function KTALearningProgress() {
  return (
    <div>
      <LearningDetailSection/>
      <LearningProgramSummary/>
      <ModuleSection/>
    </div>
  )
}
