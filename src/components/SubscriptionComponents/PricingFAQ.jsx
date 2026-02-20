import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Plus, Minus } from "lucide-react";

const faqData = [
  {
    id: "item-1",
    question: "Q. Do you offer a family discount?",
    answer:
      "Yes! We offer a 15% discount for families enrolled in multiple programs. Contact our support team to activate your family discount.",
  },
  {
    id: "item-2",
    question: "Q. When are payments due?",
    answer:
      "Payments are typically processed on the same date each month based on your initial subscription date.",
  },
  {
    id: "item-3",
    question: "Q. Can we pay weekly, fortnightly, or per term?",
    answer:
      "Currently, our system is optimized for monthly subscriptions to ensure seamless token distribution, but contact support for custom billing needs.",
  },
  {
    id: "item-4",
    question: "Q. What happens if my tokens expire?",
    answer:
      "Tokens have a 12-month rollover policy. If they are not used within that year, they will expire to make room for new learning cycles.",
  },
  {
    id: "item-5",
    question: "Q. Can I switch between plans?",
    answer:
      "Yes, you can upgrade or downgrade your family plan at any time through your account settings.",
  },
  {
    id: "item-6",
    question: "Q. Do you offer refunds?",
    answer:
      "We offer a 7-day money-back guarantee if you are not satisfied with the resources provided.",
  },
];

export default function PricingFAQ() {
  return (
    <div className="w-10/12 mx-auto 2xl:w-8/12 py-16 space-y-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <h2 className="text-3xl font-medium text-primary">Pricing FAQs</h2>
        <p className="text-gray-600 text-sm">
          Have questions? Find answers to common questions about our pricing and
          payment options.
        </p>
      </div>

      {/* Accordion List */}
      <Accordion type="single" collapsible className="space-y-4 border-none">
        {faqData.map((item) => (
          <AccordionItem
            key={item.id}
            value={item.id}
            className="border border-gray-200 rounded-xl px-6 py-1  data-[state=open]:border-gray-200 transition-all bg-white"
          >
            <AccordionTrigger
              isCustom={true}
              className="hover:no-underline cursor-pointer py-5 group"
            >
              <span className="text-xl font-medium text-primary text-left">
                {item.question}
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-6 text-gray-500 leading-relaxed text-sm">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
