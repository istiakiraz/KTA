import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import GuidelineSvg from '../Svg/GuidelineSvg';

export default function PoliciesFAQ() {

  const policies = [
    { 
      id: "1", 
      title: "1. KTA+ Parent Handbook (AU + US)", 
      desc: "Learn how KTA+ programs work, what learning models are used, and what families can expect.", 
      hasContent: true,
      content: {
        welcome: "KTA+ offers Christ-centered, personalised, project-based learning designed to nurture your child's unique journey. Our programs are built on biblical foundations and delivered by passionate Christian educators who care deeply about each student's growth.",
        applies: ["Premium Programs", "Marketplace teacher courses", "Micro-courses", "Digital products", "Coaching services"],
        models: [
          { name: "Responsive Discipleship Learning (RDL)", text: "A Christ-centered approach that adapts to each child's learning style and spiritual development." },
          { name: "The Five Theme Framework", text: "An integrated curriculum structure exclusive to KTA Premium Programs that weaves biblical wisdom through core academic subjects." }
        ],
        commitments: [
          "Support your child's learning rhythms and schedules",
          "Communicate openly with teachers about progress and concerns",
          "Maintain a safe, distraction-free learning environment",
          "Uphold our community values of respect and Christ-like character",
          "Participate in required parent-teacher conferences"
        ]
      }
    },
    { id: "2", title: "2. Code of Conduct (Parents & Students)", desc: "Guidelines for creating a respectful. Christ-honoring learning environment.", hasContent: false },
    { id: "3", title: "3. Complaints & Grievances (AU + US)", desc: "A fair, biblical pathway for resolving concerns.", hasContent: false },
    { id: "4", title: "4. Child Safety & Protection (AU + US)", desc: "How KTA+ protects children and ensures safe online learning.", hasContent: false },
    { id: "5", title: "5. Attendance & Participation (AU + US)", desc: "Guidelines for attendance in Premium Programs.", hasContent: false },
    { id: "6", title: "6. Media & Privacy (AU + US)", desc: "Privacy standards and media consent guidelines.", hasContent: false },
    { id: "7", title: "7. Technology Use & Cyber Safety", desc: "Safer responsible technology use for students and families.", hasContent: false },
    { id: "8", title: "8. Early Withdrawal & Fee Policy (AU + US)", desc: "Refund and withdrawal policies for Premium Programs.", hasContent: false },
    { id: "9", title: "9. Learning Support & Adjustment Policy", desc: "How KTA+ assists students with learning needs.", hasContent: false },
    { id: "10", title: "10. Emergency & Incident Response", desc: "Process for responding to emergencies during live Premium Program sessions.", hasContent: false },
  ];
  

  return (
    <div className="2xl:w-8/12 mx-auto w-10/12  py-10">
      <Accordion type="single" collapsible className="w-full space-y-3">
        {policies.map((policy) => (
          <AccordionItem 
            key={policy.id} 
            value={policy.id} 
            className="border border-gray-100 rounded-xl px-4 transition-all  overflow-hidden"
          >
            <AccordionTrigger className="hover:no-underline py-5  cursor-pointer [&[data-state=open]]:border-b data-[state=open]:border-gray-50">
              <div className="flex items-start gap-4 text-left">
                <div className="mt-1 shrink-0">
                  <GuidelineSvg />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-xl font-semibold text-[#1a2b47] leading-tight">
                    {policy.title}
                  </h3>
                  <p className=" text-gray-400 font-normal leading-relaxed">
                    {policy.desc}
                  </p>
                </div>
              </div>
            </AccordionTrigger>
            
            {policy.hasContent && (
              <AccordionContent className="py-6 px-12">
                <div className="text-[13px] text-[#4a5568] space-y-6 leading-relaxed">
                  {/* Section 1 */}
                  <div>
                    <h4 className="font-bold text-[#1a2b47] mb-2 uppercase text-[11px] tracking-wider">Welcome to KTA+</h4>
                    <p>{policy.content.welcome}</p>
                  </div>

                  {/* Section 2 */}
                  <div>
                    <h4 className="font-bold text-[#1a2b47] mb-2 uppercase text-[11px] tracking-wider">Where the Parent Handbook Applies</h4>
                    <p className="mb-2 text-gray-500">This handbook covers all KTA+ offerings including:</p>
                    <ul className="list-disc pl-5 space-y-1 text-gray-600">
                      {policy.content.applies.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Section 3 */}
                  <div>
                    <h4 className="font-bold text-[#1a2b47] mb-2 uppercase text-[11px] tracking-wider">Learning Models</h4>
                    <div className="space-y-4">
                      {policy.content.models.map((model, idx) => (
                        <p key={idx}>
                          <span className="font-bold text-gray-700">{idx + 1}. {model.name} —</span> {model.text}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Section 4 */}
                  <div>
                    <h4 className="font-bold text-[#1a2b47] mb-2 uppercase text-[11px] tracking-wider">Family Commitments</h4>
                    <p className="mb-2 text-gray-500">We ask families to:</p>
                    <ul className="list-disc pl-5 space-y-1 text-gray-600">
                      {policy.content.commitments.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AccordionContent>
            )}
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}