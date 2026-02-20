import React from "react";
import IProjectProgramDetailsExplore from "../../../components/IProjectProgramDetailsComponents/IProjectProgramDetailsExplore";
import IProjectProgramDetailsHero from "../../../components/IProjectProgramDetailsComponents/IProjectProgramDetailsHero";
import IProjectProhramDetailsHowWorks from "../../../components/IProjectProgramDetailsComponents/IProjectProhramDetailsHowWorks";
import IProjectProgramDetailsBuildProject from "../../../components/IProjectProgramDetailsComponents/IProjectProgramDetailsBuildProject";
import IProjectProgramDetailsCuricullum from "../../../components/IProjectProgramDetailsComponents/IProjectProgramDetailsCuricullum";
import IProjectProgramDetailsMentors from "../../../components/IProjectProgramDetailsComponents/IProjectProgramDetailsMentors";
import IProjectProgramDetailsPricing from "../../../components/IProjectProgramDetailsComponents/IProjectProgramDetailsPricing";
import IProjectProgramDetailsReview from "../../../components/IProjectProgramDetailsComponents/IProjectProgramDetailsReview";
import IProjectProgramDetailsProjects from "../../../components/IProjectProgramDetailsComponents/IProjectProgramDetailsProjects";
import IProjectProgramDetailsMentorship from "../../../components/IProjectProgramDetailsComponents/IProjectProgramDetailsMentorship";

export default function IProjectProgramDetailsPage() {
  return (
    <div>
      <IProjectProgramDetailsHero />
      <IProjectProgramDetailsExplore />
      <IProjectProhramDetailsHowWorks />
      <IProjectProgramDetailsBuildProject />
      <IProjectProgramDetailsProjects />
      <IProjectProgramDetailsMentorship />
      <IProjectProgramDetailsCuricullum />
      <IProjectProgramDetailsMentors />
      <IProjectProgramDetailsPricing />
      <IProjectProgramDetailsReview />
    </div>
  );
}
