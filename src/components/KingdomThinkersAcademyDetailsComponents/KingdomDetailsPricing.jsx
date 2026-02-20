import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, Info } from "lucide-react";
import Container from "../Common/Container";

export default function KingdomDetailsPricing() {
  const [currency, setCurrency] = useState("AUD");
  const [billingCycle, setBillingCycle] = useState("Weekly"); // Weekly, Fortnightly, Monthly, Term
  const [isFamilyDiscount, setIsFamilyDiscount] = useState(false);
  const [isCohort, setIsCohort] = useState(false); // For iProject: Individual vs Cohort

  // Exchange rate assumption: 1 AUD = 0.65 USD approx, but we'll use fixed prices from images if possible or a ratio.
  // Images show:
  // Kingdom Thinkers: $60 (Explorer), $139 (Adventure), $195 (Journey) - specific currency not explicitly linked but let's assume AUD based on "Au" context usually.
  // iProject: $175 (Custom), $75 (Mentored), $295 (DIY)
  // Let's use a simple multiplier for USD for now: 0.7
  const currencySymbol = currency === "AUD" ? "A$" : "$";
  const currencyMultiplier = currency === "AUD" ? 1 : 0.7;

  // Pricing Data
  const kingdomThinkersData = [
    {
      title: "Explorer",
      price: 60,
      period: "/week",
      description: "Engaging online learning materials",
      features: [
        "Engaging online learning materials",
        "Under 8s: Two fun 25-minute sessions weekly",
        "Ages 8+: Two 60-minute sessions for deeper learning",
        "End-of-session summaries sent to your inbox",
        "24/7 support",
        "Digital Google Doc workbook version",
        "Printable workbook version",
        "Parent guide",
        "Homeschool registration pack",
        "Qualified educator experience and guidance in shaping your child's learning pathway",
      ],
      cta: "Choose Explorer",
      popular: false,
    },
    {
      title: "Adventure",
      price: 139,
      period: "/week",
      description: "Everything in Explorer + 1:1 session",
      features: [
        "Everything in Explorer",
        "PLUS 1 x 1-hr personalized 1:1 session/week",
        "End-of-session summaries sent to your inbox",
        "24/7 support",
        "Digital Google Doc workbook version",
        "Printable workbook version",
        "Parent guide",
        "Homeschool registration pack",
        "Qualified educator experience and guidance in shaping your child's learning pathway",
      ],
      cta: "Enroll Now",
      popular: true,
      popularLabel: "Best Choice",
    },
    {
      title: "Journey",
      price: 195,
      period: "/week",
      description: "Everything in Explorer + more 1:1",
      features: [
        "Everything in Explorer",
        "PLUS 1 x 1-hr personalized 1:1 session/week",
        "End-of-session summaries sent to your inbox",
        "24/7 support",
        "Digital Google Doc workbook version",
        "Printable workbook version",
        "Parent guide",
        "Homeschool registration pack",
        "Qualified educator experience and guidance in shaping your child's learning pathway",
      ],
      cta: "Choose Journey",
      popular: false,
    },
  ];

  const iProjectData = [
    {
      title: "Custom iProject (Premium)",
      subtitle: "Fully personalized, mentor-led",
      basePrice: 175, // AUD
      cohortPrice: 140, // AUD
      period: "/week",
      features: [
        "Bespoke 10-week project design",
        "All learning materials & resources",
        "Digital Google Doc workbook version",
        "Printable workbook version",
        "Parent guide",
        "Homeschool registration pack",
        "Qualified educator experience and guidance",
        "1:1 mentor guidance and feedback",
        "Integration across Math's, Literacy, Science & more",
      ],
      cta: "Start a Custom iProject",
      popular: true,
      popularLabel: "Most Popular",
      extras: "+ A$100 / hour for 1:1 sessions",
    },
    {
      title: "Mentored iProject (Pre-Built)",
      subtitle: "Choose an existing iProject with support",
      basePrice: 75, // AUD
      cohortPrice: 64, // AUD
      period: "/week",
      features: [
        "Access to existing iProject framework",
        "Adapted to your child's goals",
        "Digital Google Doc workbook version",
        "Printable workbook version",
        "Parent guide",
        "Homeschool registration pack",
        "Qualified educator experience and guidance",
      ],
      cta: "Request This iProject with a Mentor",
      popular: false,
      extras: "+ A$100 / hour for 1:1 sessions",
    },
    {
      title: "DIY iProject (Downloadable)",
      subtitle: "Self-paced, no mentor required",
      basePrice: 295,
      cohortPrice: 295, // No discount mentioned for DIY cohort usually, or maybe same?
      period: "/project",
      features: [
        "Downloadable 10-week iProject pack",
        "Digital Google Doc workbook version",
        "Printable workbook version",
        "Parent guide",
        "Homeschool registration pack",
        "Qualified educator experience and guidance",
        "Step-by-step inquiry guide",
        "Learning outcomes and templates",
      ],
      cta: "Download DIY Pack",
      popular: false,
      payOnce: true,
      subtext: "Pay once, own it forever\nPayment plan: $30 / week x 10 weeks",
    },
  ];

  const calculatePrice = (base, isPayOnce = false) => {
    let price = base;
    if (currency === "USD") price = base * currencyMultiplier;

    // Kingdom Thinkers Logic
    if (!isPayOnce) {
      if (billingCycle === "Fortnightly") price = price * 2;
      else if (billingCycle === "Monthly") price = price * 4;
      else if (billingCycle === "Term") price = price * 10;
    }

    // Discounts
    if (isFamilyDiscount) {
      price = price * 0.85; // 15% off
    }

    return Math.round(price);
  };

  const calculateIProjectPrice = (plan) => {
    let price = isCohort ? plan.cohortPrice : plan.basePrice;
    if (currency === "USD") price = price * currencyMultiplier;
    return Math.round(price);
  };

  return (
    <div className="w-full py-14 bg-white">
      <Container className="">
        <div className="text-center mb-12">
          <p className="text-gray-500 uppercase tracking-widest text-base font-semibold mb-2">
            • Pricing
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold mb-4 text-Primary">
            Simple, flexible options
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Premium pathways for every family: fully custom, mentored pre-built,
            or DIY — each includes a digital and printable workbook, parent
            guide, homeschool registration pack, and qualified educator
            guidance.
          </p>
        </div>

        <Tabs defaultValue="kingdom" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="bg-[#f4f7ff] p-1 rounded-full border border-gray-200">
              <TabsTrigger
                value="kingdom"
                className="rounded-full px-6 py-3 data-[state=active]:bg-Primary data-[state=active]:text-white data-[state=inactive]:text-gray-600 transition-all duration-200"
              >
                Kingdom Thinkers Academy
              </TabsTrigger>
              <TabsTrigger
                value="iproject"
                className="rounded-full px-6 py-3 data-[state=active]:bg-Primary data-[state=active]:text-white data-[state=inactive]:text-gray-600 transition-all duration-200"
              >
                iProject International
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Kingdom Thinkers Content */}
          <TabsContent value="kingdom">
            {/* Controls */}
            <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-10 flex-wrap">
              {/* Currency Toggle */}
              <div className="bg-white border text-base rounded-md p-1 flex">
                <button
                  onClick={() => setCurrency("AUD")}
                  className={`px-3 py-1.5 rounded ${currency === "AUD" ? "bg-Primary text-white" : "text-gray-600 hover:bg-gray-50"}`}
                >
                  AUD
                </button>
                <button
                  onClick={() => setCurrency("USD")}
                  className={`px-3 py-1.5 rounded ${currency === "USD" ? "bg-Primary text-white" : "text-gray-600 hover:bg-gray-50"}`}
                >
                  USD
                </button>
              </div>

              {/* Frequency Toggle */}
              <div className="bg-white border text-base rounded-md p-1 flex overflow-x-auto max-w-full">
                {["Weekly", "Fortnightly", "Monthly", "Term"].map((cycle) => (
                  <button
                    key={cycle}
                    onClick={() => setBillingCycle(cycle)}
                    className={`px-3 py-1.5 rounded whitespace-nowrap ${billingCycle === cycle ? "bg-Primary text-white" : "text-gray-600 hover:bg-gray-50"}`}
                  >
                    Per {cycle.toLowerCase().replace("weekly", "week")}
                  </button>
                ))}
              </div>

              {/* Family Discount */}
              <div
                className="flex items-center gap-2 text-base text-gray-700 cursor-pointer"
                onClick={() => setIsFamilyDiscount(!isFamilyDiscount)}
              >
                <div
                  className={`w-5 h-5 border rounded flex items-center justify-center ${isFamilyDiscount ? "bg-Primary border-Primary" : "border-gray-300 bg-white"}`}
                >
                  {isFamilyDiscount && (
                    <Check className="w-3.5 h-3.5 text-white" />
                  )}
                </div>
                <span>Apply family discount (15%)</span>
              </div>
            </div>

            <div className="text-center text-base text-gray-500 mb-8 max-w-4xl mx-auto">
              Families receive a 15% discount. Pay weekly, fortnightly, monthly
              (4x), or per term (10 weeks). Payments are made the week prior.
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {kingdomThinkersData.map((plan, index) => (
                <div
                  key={index}
                  className="border border-gray-200 rounded-2xl p-6 flex flex-col h-full bg-white shadow-sm hover:shadow-md transition-shadow relative"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-Primary">
                      {plan.title}
                    </h3>
                    {plan.popular && (
                      <span className="bg-[#bce3eb] text-Primary text-base font-bold px-2 py-1 rounded-full uppercase tracking-wide">
                        {plan.popularLabel}
                      </span>
                    )}
                  </div>

                  <div className="mb-6">
                    <span className="text-4xl font-bold text-Primary">
                      {currencySymbol}
                      {calculatePrice(plan.price)}
                    </span>
                    <span className="text-gray-500 ml-1 font-medium">
                      /{billingCycle.toLowerCase().replace("weekly", "week")}
                    </span>
                  </div>

                  <button className="w-full bg-Primary text-white font-semibold py-3 rounded-lg mb-6 hover:bg-[#2c4b70] transition-colors">
                    {plan.cta}
                  </button>

                  <div className="mb-4">
                    <p className="font-semibold text-Primary mb-3">
                      What's included:
                    </p>
                    <ul className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <div className="mt-1 min-w-4 text-Primary">
                            <div className="bg-[#4b5563] rounded-full p-0.5 w-4 h-4 flex items-center justify-center">
                              <Check
                                className="w-3 h-3 text-white"
                                strokeWidth={3}
                              />
                            </div>
                          </div>
                          <span className="text-base text-gray-600 leading-relaxed">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* iProject Content */}
          <TabsContent value="iproject">
            {/* Controls */}
            <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-10 flex-wrap">
              {/* Currency */}
              <div className="bg-white border text-base rounded-md p-1 flex">
                <button
                  onClick={() => setCurrency("AUD")}
                  className={`px-3 py-1.5 rounded ${currency === "AUD" ? "bg-Primary text-white" : "text-gray-600 hover:bg-gray-50"}`}
                >
                  AUD
                </button>
                <button
                  onClick={() => setCurrency("USD")}
                  className={`px-3 py-1.5 rounded ${currency === "USD" ? "bg-Primary text-white" : "text-gray-600 hover:bg-gray-50"}`}
                >
                  USD
                </button>
              </div>

              {/* Period - fixed for iProject mostly per week but let's keep visual consistency if needed, though designs vary. Let's simplfy to Type toggle as per image 1/4 */}
              <div className="bg-white border text-base rounded-md p-1 flex">
                <button
                  onClick={() => setIsCohort(false)}
                  className={`px-3 py-1.5 rounded ${!isCohort ? "bg-Primary text-white" : "text-gray-600 hover:bg-gray-50"}`}
                >
                  Individual
                </button>
                <button
                  onClick={() => setIsCohort(true)}
                  className={`px-3 py-1.5 rounded ${isCohort ? "bg-Primary text-white" : "text-gray-600 hover:bg-gray-50"}`}
                >
                  Cohort
                </button>
              </div>
            </div>

            <div className="text-center text-base text-gray-500 mb-8 max-w-4xl mx-auto h-6">
              {isCohort ? (
                <span className="text-emerald-600 font-medium">
                  Cohort discount applied
                </span>
              ) : (
                <span>&nbsp;</span>
              )}
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {iProjectData.map((plan, index) => (
                <div
                  key={index}
                  className="border border-gray-200 rounded-2xl p-6 flex flex-col h-full bg-white shadow-sm hover:shadow-md transition-shadow relative"
                >
                  <div className="flex flex-col mb-4">
                    <h3 className="text-xl font-bold text-Primary mb-1">
                      {plan.title}
                    </h3>
                    <p className="text-base text-gray-500">{plan.subtitle}</p>
                  </div>

                  <div className="mb-1">
                    {/* Price */}
                    <span className="text-4xl font-bold text-Primary">
                      {currencySymbol}
                      {calculateIProjectPrice(plan)}
                    </span>
                    <span className="text-gray-500 ml-1 font-medium">
                      {plan.period}
                    </span>
                  </div>

                  {/* Discount Label or Extra Info */}
                  <div className="min-h-8 mb-4">
                    {isCohort && !plan.payOnce && (
                      <p className="text-emerald-600 text-base font-medium">
                        Cohort discount applied
                      </p>
                    )}
                    {plan.extras && (
                      <p className="text-sm text-gray-500 mt-1">
                        {plan.extras}
                      </p>
                    )}
                    {plan.subtext && (
                      <p className="text-sm text-gray-500 mt-1 whitespace-pre-line">
                        {plan.subtext}
                      </p>
                    )}
                  </div>

                  {/* Popular Badge absolute position if needed, or inline */}
                  {plan.popular && (
                    <div className="absolute top-6 right-6">
                      <span className="bg-[#bce3eb] text-Primary text-sm font-bold px-2 py-1 rounded-full uppercase tracking-wide">
                        {plan.popularLabel}
                      </span>
                    </div>
                  )}

                  <button className="w-full bg-Primary text-white font-semibold py-3 rounded-lg mb-6 hover:bg-[#2c4b70] transition-colors text-base">
                    {plan.cta}
                  </button>

                  <div className="mb-4">
                    <p className="font-semibold text-Primary mb-3">
                      What's included:
                    </p>
                    <ul className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <div className="mt-1 min-w-4 text-Primary">
                            <div className="bg-[#4b5563] rounded-full p-0.5 w-4 h-4 flex items-center justify-center">
                              <Check
                                className="w-3 h-3 text-white"
                                strokeWidth={3}
                              />
                            </div>
                          </div>
                          <span className="text-base text-gray-600 leading-relaxed">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* free trial part */}
        <div className="mt-14 p-7.5 rounded-3xl border border-[#DFE3E8] ">
          <h2 className="text-[28px] font-medium text-center">
            Experience Kingdom Education — Free for Your First Week
          </h2>
          <p className="my-6 max-w-4xl mx-auto text-center text-Text">
            See how faith and curiosity come alive through Kingdom Thinkers
            Academy's Christ-centered, project-based learning. Your child will
            explore real-world projects, build confidence, and grow in wisdom —
            all guided by caring teachers who teach through a biblical
            worldview.
          </p>

          <div className="flex items-center justify-center mb-6">
            <button className="py-3.5 px-9 rounded-xl bg-Primary text-white cursor-pointer hover:bg-Text hover:opacity-85 duration-300">
              Start Your Free Trial
            </button>
          </div>

          <p className="text-sm text-center leading-relaxed text-Text">
            Discover the joy of learning with purpose. No contracts, no pressure
            —just a week of transformation for your family.
          </p>
        </div>
      </Container>
    </div>
  );
}
