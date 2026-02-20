import React from "react";
import SectionHeader from "../../../components/SectionHeader/SectionHeader";
import FamilyLearningPlans from "../../../components/SubscriptionComponents/FamilyLearningPlans";
import HowTokensWork from "../../../components/SubscriptionComponents/HowTokensWork";
import KTATokenEconomy from "../../../components/SubscriptionComponents/KTATokenEconomy";
import PricingFAQ from "../../../components/SubscriptionComponents/PricingFAQ";

export default function SubscriptionPage() {
  return (
    <section className="mb-20">
      <SectionHeader
        title="KTA + Subscription & Tokens"
        description="Flexible learning options for every family"/>

      <FamilyLearningPlans/>
      <HowTokensWork/>
      <KTATokenEconomy/>
      <PricingFAQ/>
    </section>
  );
}
