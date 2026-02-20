import React from "react";
import SectionHeader from "../../../components/SectionHeader/SectionHeader";
import PoliciesFAQ from "../../../components/PoliciesGuidelinesComponents/PoliciesFAQ";

export default function PoliciesGuidelinesPage() {
  return (
    <section className="mb-20">
      <SectionHeader
        title=" Policies & Guidelines"
        description="Access all KTA+ parent policies, handbooks, procedures, and compliance information for Premium Programs, Marketplace Courses, Micro-courses, Digital Products, and Coaching."
      />

      <PoliciesFAQ/>
    </section>
  );
}
