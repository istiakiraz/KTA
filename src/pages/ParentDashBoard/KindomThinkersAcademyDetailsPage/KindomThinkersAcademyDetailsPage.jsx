import React from "react";
import KingdomDetailsHero from "../../../components/KingdomThinkersAcademyDetailsComponents/KingdomDetailsHero";
import KingdomDetailsExploreCourses from "../../../components/KingdomThinkersAcademyDetailsComponents/KingdomDetailsExploreCourses";
import KingdomDetailsThemeFramework from "../../../components/KingdomThinkersAcademyDetailsComponents/KingdomDetailsThemeFramework";
import KingdomDetailsTransdiciplinaryLearning from "../../../components/KingdomThinkersAcademyDetailsComponents/KingdomDetailsTransdiciplinaryLearning";
import KingdomDetailsFramework from "../../../components/KingdomThinkersAcademyDetailsComponents/KingdomDetailsFramework";
import KingdomDetailsExploreTheme from "./../../../components/KingdomThinkersAcademyDetailsComponents/KingdomDetailsExploreTheme";
import KingdomDetailsActiveCourses from "../../../components/KingdomThinkersAcademyDetailsComponents/KingdomDetailsActiveCourses";
import KingdomDetailsCurriculum from "../../../components/KingdomThinkersAcademyDetailsComponents/KingdomDetailsCurriculum";
import KingdomDetailsMentors from "../../../components/KingdomThinkersAcademyDetailsComponents/KingdomDetailsMentors";
import KingdomDetailsPricing from "../../../components/KingdomThinkersAcademyDetailsComponents/KingdomDetailsPricing";
import KingdomDetailsReview from "../../../components/KingdomThinkersAcademyDetailsComponents/KingdomDetailsReview";
import KingdomDetailsStatementFaith from "../../../components/KingdomThinkersAcademyDetailsComponents/KingdomDetailsStatementFaith";
import KingdomDetailsAvailableDownloads from "../../../components/KingdomThinkersAcademyDetailsComponents/KingdomDetailsAvailableDownloads";
import KingdomDetailsControl from "../../../components/KingdomThinkersAcademyDetailsComponents/KingdomDetailsControl";
import KingdomDetailsPricingFAQ from './../../../components/KingdomThinkersAcademyDetailsComponents/KingdomDetailsPricingFAQ';

export default function KindomThinkersAcademyDetailsPage() {
  return (
    <div>
      <KingdomDetailsHero />
      <KingdomDetailsExploreCourses />
      <KingdomDetailsThemeFramework />
      <KingdomDetailsTransdiciplinaryLearning />
      <KingdomDetailsFramework />
      <KingdomDetailsExploreTheme />
      <KingdomDetailsActiveCourses />
      <KingdomDetailsCurriculum />
      <KingdomDetailsControl/>
      <KingdomDetailsMentors />
      <KingdomDetailsPricing />
      <KingdomDetailsAvailableDownloads />
      <KingdomDetailsPricingFAQ/>
      <KingdomDetailsReview />
      <KingdomDetailsStatementFaith />
    </div>
  );
}
