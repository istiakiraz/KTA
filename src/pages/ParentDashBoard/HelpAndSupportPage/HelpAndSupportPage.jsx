import React from "react";
import FAQSection from "../../../components/HelpAndSupportComponents/FAQSection";
import QuickSupportSection from "../../../components/HelpAndSupportComponents/QuickSupportSection";
import PastSupportRequests from "../../../components/HelpAndSupportComponents/PastSupportRequests";
import EmergencyInfoSection from "../../../components/HelpAndSupportComponents/EmergencyInfoSection";
import SectionHeader from "../../../components/SectionHeader/SectionHeader";

export default function HelpAndSupportPage() {
  return (
    <section className="mb-20">
      {/* section header */}
   
      <SectionHeader
        title="   Help & Support"
        description="Manage your child’s learning, progress, and resources in one place."/>

      {/* page content */}

      <div className="2xl:w-8/12 mx-auto w-10/12 py-10 ">
        <FAQSection />
        <QuickSupportSection />
        <PastSupportRequests />
        <EmergencyInfoSection />

        <p className="text-center text-gray-600 mt-10">
          Thank you for partnering with KTA+ in your child's learning journey.
          Our team is always here to help.
        </p>
      </div>
    </section>
  );
}
