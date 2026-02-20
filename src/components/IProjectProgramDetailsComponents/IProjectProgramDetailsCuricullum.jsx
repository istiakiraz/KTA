import React, { useState } from "react";
import Container from "../Common/Container";
import { CircleCheckBig, FileText, Flag, Globe } from "lucide-react";

const ausOptions = [
  {
    id: 1,
    title: "Aligned with Australian Curriculum v9",
  },
  {
    id: 2,
    title: "Homeschool registration compatible",
  },
  {
    id: 3,
    title: "Progress reporting for parents",
  },
  {
    id: 4,
    title: "Cross curricular project connections",
  },
  {
    id: 5,
    title: "Inquiry based learning approach",
  },
  {
    id: 6,
    title: "Portfolio base assessment",
  },
];

const usaOptions = [
  {
    id: 1,
    title: "Aligned with state curriculum",
  },
  {
    id: 2,
    title: "Homeschool friendly documentation",
  },
  {
    id: 3,
    title: "Standards-based assessment",
  },
  {
    id: 4,
    title: "Project-based learning framework",
  },
  {
    id: 5,
    title: "Common Core compatible",
  },
  {
    id: 6,
    title: "Transcript ready reporting",
  },
];

export default function IProjectProgramDetailsCuricullum() {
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
                className={`py-2.5 px-3.5 rounded-[10px] text-lg w-full ${step === option?.id ? "text-white bg-linear-to-b from-[#358CF1] to-[#0FB2D7]" : "text-Primary"}`}
              >
                {option?.option}
              </button>
            ))}
          </div>
        </div>

        {step === 1 ? (
          <>
            {/* for australia tab */}
            <div className="p-10 rounded-3xl bg-[#F7FAFD] border border-[#D5E4FC]">
              <div className="flex items-center gap-5">
                <p className="w-14 h-14 rounded-xl bg-linear-to-r from-[#358CF1] to-[#0FB2D7] flex items-center justify-center">
                  <Globe className="size-8 text-white" />
                </p>
                <div>
                  <h3 className="text-xl font-medium leading-relaxed">
                    Australian Curriculum Alignment
                  </h3>
                  <p className="text-lg text-[#2B323299] mt-1">
                    Meets Australian Curriculum v9 standards
                  </p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {ausOptions?.map((option, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <p>
                      <CircleCheckBig className="text-[#358CF1]" />
                    </p>
                    <div>
                      <h4 className="text-lg text-[#2B3232] font-medium">
                        {option?.title}
                      </h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            {/* for usa tab card */}
            <div className="p-10 rounded-3xl bg-[#F7FAFD] border border-[#D5E4FC]">
              <div className="flex items-center gap-5">
                <p className="w-14 h-14 rounded-xl bg-linear-to-r from-[#358CF1] to-[#0FB2D7] flex items-center justify-center">
                  <Globe className="size-8 text-white" />
                </p>
                <div>
                  <h3 className="text-xl font-medium leading-relaxed">
                    US State Standards Alignment
                  </h3>
                  <p className="text-lg text-[#2B323299] mt-1">
                    Meets Common Core and state benchmarks
                  </p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {usaOptions?.map((option, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <p>
                      <CircleCheckBig className="text-[#358CF1]" />
                    </p>
                    <div>
                      <h4 className="text-lg text-[#2B3232] font-medium">
                        {option?.title}
                      </h4>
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
