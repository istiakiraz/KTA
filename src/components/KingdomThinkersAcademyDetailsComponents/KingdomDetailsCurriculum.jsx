import React, { useState } from "react";
import Container from "../Common/Container";
import { CircleCheckBig, FileText, Flag } from "lucide-react";

const usaOptions = [
  {
    id: 1,
    title: "State Standards",
    description: "Custom by state",
    icon: <FileText className="text-[#155DFC]" />,
    color: "#155DFC",
  },
  {
    id: 2,
    title: "ESA Compliance",
    description: "Funding documentation",
    icon: <CircleCheckBig className="text-[#00A63E]" />,
    color: "#00A63E",
  },
  {
    id: 3,
    title: "Auto Reports",
    description: "State specific formats",
    icon: <Flag className="text-[#9810FA]" />,
  },
];

const ausOptions = [
  {
    id: 1,
    title: "Curriculum Mapping",
    description: "Full alignment documentation",
    icon: <FileText className="text-[#155DFC]" />,
  },
  {
    id: 2,
    title: "Reporting Tools",
    description: "Auto generated reports",
    icon: <CircleCheckBig className="text-[#00A63E]" />,
  },
  {
    id: 3,
    title: "Registration",
    description: "Homeschool compliance",
    icon: <Flag className="text-[#9810FA]" />,
  },
];

export default function KingdomDetailsCurriculum() {
  const [step, setStep] = useState(1);
  const tabOptions = [
    {
      id: 1,
      option: "Australia",
    },
    {
      id: 2,
      option: "USA",
    },
  ];
  return (
    <div className="w-full bg-white py-14">
      <Container>
        <div className="mb-8">
          <h2 className="text-4xl font-medium leading-14 text-center">
            Curriculum Alignment
          </h2>
          <p className="text-lg text-[#2B3232] leading-relaxed text-center">
            Tailored support for both Australian and United States families
          </p>

          <div className="mt-10 bg-[#ECECF0] py-1.5 px-4 rounded-2xl flex items-center gap-8">
            {tabOptions?.map((option, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setStep(option?.id)}
                className={`py-2.5 px-3.5 rounded-[10px] text-lg w-full ${step === option?.id ? "text-white bg-linear-to-b from-[#10B984] to-[#13B8A5]" : "text-Primary"}`}
              >
                {option?.option}
              </button>
            ))}
          </div>
        </div>

        {step === 1 ? (
          <>
            {/* for australia tab */}
            <div className="p-10 rounded-3xl bg-[#FAFDFC] border border-[#CEF1E6]">
              <h3 className="text-xl font-medium leading-relaxed">
                Australian Curriculum Support
              </h3>
              <p className="text-lg text-[#2B323299] mt-1.5">
                Aligned with the Australian Curriculum v9 for homeschool
                registration and reporting. Flexible enough for expat families
                abroad.
              </p>

              <div className="mt-8 grid grid-cols-3">
                {ausOptions?.map((option, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <p>{option?.icon}</p>
                    <div>
                      <h4 className="text-lg text-Text font-medium">
                        {option?.title}
                      </h4>
                      <p className="text-lg text-[#2B323299] mt-1">
                        {option?.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            {/* for usa tab card */}
            <div className="p-10 rounded-3xl bg-[#FAFDFC] border border-[#CEF1E6]">
              <h3 className="text-xl font-medium leading-relaxed">
                United States Curriculum Support
              </h3>
              <p className="text-lg text-[#2B323299] mt-1.5">
                Alignment varies by state and ESA funding requirements.
                State-specific reporting tools and curriculum mapping are
                available inside the dashboard.
              </p>

              <div className="mt-8 grid grid-cols-3">
                {usaOptions?.map((option, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <p>{option?.icon}</p>
                    <div>
                      <h4 className="text-lg text-Text font-medium">
                        {option?.title}
                      </h4>
                      <p className="text-lg text-[#2B323299] mt-1">
                        {option?.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </Container>
    </div>
  );
}
