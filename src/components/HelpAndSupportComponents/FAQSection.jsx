import { Minus, Plus, Search } from "lucide-react";
import React, { useState } from "react";
import {Accordion, AccordionContent, AccordionItem, AccordionTrigger,} from "@/components/ui/accordion";
import TechnicalSvg from "../Svg/TechnicalSvg";
import PaymentSvg from "../Svg/PaymentSvg";
import CartSvg from "../Svg/CartSvg";
import ProgramSvg from "../Svg/ProgramSvg";
import FileSvg from "../Svg/FileSvg";
import WalletSvg from "../Svg/WalletSvg";
import SafetySvg from "../Svg/SafetySvg";

export default function FAQSection() {

 const [openIndex, setOpenIndex] = useState({
    categoryIndex: null,
    questionIndex: null,
  });

  const faqs = [
    {
      title: "Technical Problems",
      icon: TechnicalSvg,
      content: [
        {
          question: "Why can't my child access their lesson?",
          answer:
            "This usually happens when a session hasn't been unlocked yet by the teacher. Check the Weekly Progression tab to see when lessons become available. Teachers unlock lessons based on completion of previous work. If the issue persists, please contact support.",
        },
        {
          question: "Video is not loading — what should I do?",
          answer:
            "This usually happens when a session hasn't been unlocked yet by the teacher. Check the Weekly Progression tab to see when lessons become available. Teachers unlock lessons based on completion of previous work. If the issue persists, please contact support.",
        },
        {
          question: "My audio/microphone isn't working.",
          answer:
            "This usually happens when a session hasn't been unlocked yet by the teacher. Check the Weekly Progression tab to see when lessons become available. Teachers unlock lessons based on completion of previous work. If the issue persists, please contact support.",
        },
      ],
    },
    {
      title: "Payment & Billing",
      icon: PaymentSvg,
      content: [
        {
          question: "Why can't my child access their lesson?",
          answer:
            "This usually happens when a session hasn't been unlocked yet by the teacher. Check the Weekly Progression tab to see when lessons become available. Teachers unlock lessons based on completion of previous work. If the issue persists, please contact support.",
        },
        {
          question: "Video is not loading — what should I do?",
          answer:
            "This usually happens when a session hasn't been unlocked yet by the teacher. Check the Weekly Progression tab to see when lessons become available. Teachers unlock lessons based on completion of previous work. If the issue persists, please contact support.",
        },
        {
          question: "My audio/microphone isn't working.",
          answer:
            "This usually happens when a session hasn't been unlocked yet by the teacher. Check the Weekly Progression tab to see when lessons become available. Teachers unlock lessons based on completion of previous work. If the issue persists, please contact support.",
        },
      ],
    },
    {
      title: "Course Purchase Questions",
      icon: CartSvg,
      content: [
        {
          question: "Why can't my child access their lesson?",
          answer:
            "This usually happens when a session hasn't been unlocked yet by the teacher. Check the Weekly Progression tab to see when lessons become available. Teachers unlock lessons based on completion of previous work. If the issue persists, please contact support.",
        },
        {
          question: "Video is not loading — what should I do?",
          answer:
            "This usually happens when a session hasn't been unlocked yet by the teacher. Check the Weekly Progression tab to see when lessons become available. Teachers unlock lessons based on completion of previous work. If the issue persists, please contact support.",
        },
        {
          question: "My audio/microphone isn't working.",
          answer:
            "This usually happens when a session hasn't been unlocked yet by the teacher. Check the Weekly Progression tab to see when lessons become available. Teachers unlock lessons based on completion of previous work. If the issue persists, please contact support.",
        },
      ],
    },
    {
      title: "Program Learning Model",
      icon: ProgramSvg,
      content: [
        {
          question: "Why can't my child access their lesson?",
          answer:
            "This usually happens when a session hasn't been unlocked yet by the teacher. Check the Weekly Progression tab to see when lessons become available. Teachers unlock lessons based on completion of previous work. If the issue persists, please contact support.",
        },
        {
          question: "Video is not loading — what should I do?",
          answer:
            "This usually happens when a session hasn't been unlocked yet by the teacher. Check the Weekly Progression tab to see when lessons become available. Teachers unlock lessons based on completion of previous work. If the issue persists, please contact support.",
        },
        {
          question: "My audio/microphone isn't working.",
          answer:
            "This usually happens when a session hasn't been unlocked yet by the teacher. Check the Weekly Progression tab to see when lessons become available. Teachers unlock lessons based on completion of previous work. If the issue persists, please contact support.",
        },
      ],
    },
    {
      title: "Resource Library Access",
      icon: FileSvg,
      content: [
        {
          question: "Why can't my child access their lesson?",
          answer:
            "This usually happens when a session hasn't been unlocked yet by the teacher. Check the Weekly Progression tab to see when lessons become available. Teachers unlock lessons based on completion of previous work. If the issue persists, please contact support.",
        },
        {
          question: "Video is not loading — what should I do?",
          answer:
            "This usually happens when a session hasn't been unlocked yet by the teacher. Check the Weekly Progression tab to see when lessons become available. Teachers unlock lessons based on completion of previous work. If the issue persists, please contact support.",
        },
        {
          question: "My audio/microphone isn't working.",
          answer:
            "This usually happens when a session hasn't been unlocked yet by the teacher. Check the Weekly Progression tab to see when lessons become available. Teachers unlock lessons based on completion of previous work. If the issue persists, please contact support.",
        },
      ],
    },
    {
      title: "Tokens & Wallet",
      icon: WalletSvg,
      content: [
        {
          question: "Why can't my child access their lesson?",
          answer:
            "This usually happens when a session hasn't been unlocked yet by the teacher. Check the Weekly Progression tab to see when lessons become available. Teachers unlock lessons based on completion of previous work. If the issue persists, please contact support.",
        },
        {
          question: "Video is not loading — what should I do?",
          answer:
            "This usually happens when a session hasn't been unlocked yet by the teacher. Check the Weekly Progression tab to see when lessons become available. Teachers unlock lessons based on completion of previous work. If the issue persists, please contact support.",
        },
        {
          question: "My audio/microphone isn't working.",
          answer:
            "This usually happens when a session hasn't been unlocked yet by the teacher. Check the Weekly Progression tab to see when lessons become available. Teachers unlock lessons based on completion of previous work. If the issue persists, please contact support.",
        },
      ],
    },
    {
      title: "Safety & Privacy",
      icon: SafetySvg,
      content: [
        {
          question: "Why can't my child access their lesson?",
          answer:
            "This usually happens when a session hasn't been unlocked yet by the teacher. Check the Weekly Progression tab to see when lessons become available. Teachers unlock lessons based on completion of previous work. If the issue persists, please contact support.",
        },
        {
          question: "Video is not loading — what should I do?",
          answer:
            "This usually happens when a session hasn't been unlocked yet by the teacher. Check the Weekly Progression tab to see when lessons become available. Teachers unlock lessons based on completion of previous work. If the issue persists, please contact support.",
        },
        {
          question: "My audio/microphone isn't working.",
          answer:
            "This usually happens when a session hasn't been unlocked yet by the teacher. Check the Weekly Progression tab to see when lessons become available. Teachers unlock lessons based on completion of previous work. If the issue persists, please contact support.",
        },
      ],
    },
  ];

  return (
    <div>
      <h3 className="text-3xl font-medium ">Frequently Asked Questions</h3>

      {/* search box */}
      <div className="mt-4 mb-8 relative">
        <input
          type="text"
          placeholder="Search for help... (e.g., billing, access issues, teacher communication)"
          className="w-full  bg-gray-100 placeholder:text-gray-400 text-primary rounded-md py-4 px-12 border focus:outline-none "
        />
        <span className="absolute left-3 top-1/2 -translate-y-1/2">
          <Search />
        </span>
      </div>
      <hr />



     {/* FAQ Content */}
      <div className="my-8">
        {faqs.map((faq, categoryIdx) => {
          const Icon = faq.icon;

          return (
            <Accordion key={categoryIdx} type="single" collapsible>
              <AccordionItem
                value={`category-${categoryIdx}`}
                className="border mb-4 border-gray-200   rounded-2xl"
              >
                <AccordionTrigger className="text-xl px-6 py-6 cursor-pointer font-medium">
                  <span className="flex items-center gap-2">
                    <Icon />
                    {faq.title}
                  </span>
                </AccordionTrigger>

                <AccordionContent>
                  <div className="px-6">
                    {faq.content.map((item, questionIdx) => {
                      const isOpen =
                        openIndex.categoryIndex === categoryIdx &&
                        openIndex.questionIndex === questionIdx;

                      return (
                        <div
                          key={questionIdx}
                          className="border-b border-slate-200 py-4 cursor-pointer"
                          onClick={() =>
                            setOpenIndex(
                              isOpen
                                ? {
                                    categoryIndex: null,
                                    questionIndex: null,
                                  }
                                : {
                                    categoryIndex: categoryIdx,
                                    questionIndex: questionIdx,
                                  }
                            )
                          }
                        >
                          <div className="flex items-center justify-between">
                            <h3 className="text-base font-medium">
                              {item.question}
                            </h3>
                            {isOpen ? (
                              <Minus size={18} color="gray" />
                            ) : (
                              <Plus size={18} color="gray"  />
                            )}
                          </div>

                          <p
                            className={`text-sm text-slate-500 transition-all duration-300 ease-in-out ${
                              isOpen
                                ? "opacity-100 max-h-40 pt-4"
                                : "opacity-0 max-h-0 overflow-hidden"
                            }`}
                          >
                            {item.answer}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          );
        })}
      </div>
    </div>
  );
}
