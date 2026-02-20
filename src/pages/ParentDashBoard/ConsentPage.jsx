import React from "react";
import SectionHeader from "../../components/SectionHeader/SectionHeader";
import ConsentRecords from "../../components/ConsentComponents/ConsentRecords";

export default function ConsentPage() {
  return (
    <section className="mb-20">
      <SectionHeader title="Consent Records"
      description="Manage your children's consent and safety forms."
      />

      <ConsentRecords/>
    </section>
  );
}
