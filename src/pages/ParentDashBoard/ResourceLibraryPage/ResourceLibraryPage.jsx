import React from "react";
import SectionHeader from "../../../components/SectionHeader/SectionHeader";
import ResourcesTable from "../../../components/ResourceLibraryComponents/ResourceLibraryTable";

export default function ResourceLibraryPage() {
  return (
    <section className="mb-20 ">
      <SectionHeader
        title="Resource Library"
        description="All learning resources you've purchased for your children, in one place."/>
        
      <ResourcesTable />
    </section>
  );
}
