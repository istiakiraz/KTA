import React from "react";
import Container from "../Common/Container";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { CircleMinus, CirclePlus } from 'lucide-react';

const faqs = [
  {
    question: "Do you offer a family discount?",
    answer:
      "Yes. Families receive a 15% discount, use the toggle above to preview discounted pricing across plans.",
    expanded: false,
  },
  {
    question: "Can we pay weekly, fortnightly, or per term?",
    answer:
      "Absolutely. Select Per week, Per fortnight, Per month (4x), or Per term(10 weeks) to see totals.",
    expanded: false,
  },
  {
    question: "When are payments due?",
    answer: "Payments are made the week prior to classes.",
    expanded: false,
  },
  {
    question: "How is monthly calculated?",
    answer: "Monthly is a simple weekly for clarity.",
    expanded: false,
  },
];

export default function KingdomDetailsPricingFAQ() {
  return (
    <div className="bg-white py-14 w-full">
      <Container>
        <h2 className="text-xl font-medium text-Primary">Pricing FAQs</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
          {faqs.map((faq) => (
            <Accordion key={faq.id} type="single" collapsible>
              <AccordionItem
                value={`item-${faq.id}`}
                className="border border-gray-200 rounded-xl"
              >
                <AccordionTrigger className="px-5 py-5 font-semibold text-gray-900 text-base hover:no-underline [&>svg]:hidden">
                  <div className="flex items-center justify-between w-full">
                    <span>{faq?.question}</span>
                    <CircleMinus className="h-5 w-5 text-gray-400 shrink-0 transition-transform duration-200 group-data-[state=open]:hidden!" />
                    <CirclePlus className="h-5 w-5 text-gray-400 shrink-0 transition-transform duration-200 hidden group-data-[state=open]:block!" />
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-5 pb-5 pt-0 text-gray-500 text-base leading-relaxed">
                  {faq?.answer}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          ))}
        </div>
      </Container>
    </div>
  );
}
