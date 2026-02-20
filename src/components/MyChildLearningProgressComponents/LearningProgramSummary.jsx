import { Plus } from "lucide-react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
} from "@/components/ui/accordion";
import Container from "../Common/Container";
import { SlArrowDown } from "react-icons/sl";

const items = [
    {
        title: "Program Summary",
        content: (
            <div className="space-y-8">
                {/* Big Picture */}
                <div>
                    <h3 className="text-[#252B2B] font-[Public_Sans] text-[32px] font-semibold leading-[48px]">
                        Kingdom Thinker Big Picture Statement
                    </h3>
                    <p className="text-[#454F5B] font-[Public_Sans] text-xl font-normal leading-[30px]">
                        God calls us to explore His creation, care for it wisely, and reflect
                        His creativity through our projects.
                    </p>
                </div>

                {/* Key Concepts & Questions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <h4 className="text-black font-[Public_Sans] text-2xl font-semibold leading-[34px] mb-2">Key Concepts</h4>
                        <ul className="list-disc list-inside space-y-1 text-[#212B36] font-[Public_Sans] text-base font-normal leading-[30px]">
                            <li>Creation</li>
                            <li>Stewardship</li>
                            <li>Innovation</li>
                            <li>Wisdom</li>
                            <li>Responsibility</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-black font-[Public_Sans] text-2xl font-semibold leading-[34px] mb-2">Key Questions</h4>
                        <ul className="list-disc list-inside space-y-1 text-[#212B36] font-[Public_Sans] text-base font-normal leading-[30px]">
                            <li>How does creation reveal God's nature?</li>
                            <li>What does it mean to be a good steward?</li>
                            <li>How can I use creativity to serve others?</li>
                            <li>How can I find God's truth in science and discovery?</li>
                            <li>What difference can my project make in the world?</li>
                        </ul>
                    </div>
                </div>

                {/* Final Product & Success Criteria */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <h4 className="text-black font-[Public_Sans] text-2xl font-semibold leading-[34px] mb-2">
                            Final Product Options
                        </h4>
                        <ul className="list-disc list-inside space-y-1 text-[#212B36] font-[Public_Sans] text-base font-normal leading-[30px]">
                            <li>Portfolio presentation</li>
                            <li>Performance or demonstration</li>
                            <li>Digital project</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-black font-[Public_Sans] text-2xl font-semibold leading-[34px] mb-2">
                            Success Criteria
                        </h4>
                        <ul className="list-disc list-inside space-y-1 text-[#212B36] font-[Public_Sans] text-base font-normal leading-[30px]">
                            <li>I can connect my project to God's big story.</li>
                            <li>
                                I can demonstrate learning through creativity and reflection.
                            </li>
                            <li>
                                I can explain how my choices show stewardship and wisdom.
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Universal Skills */}
                <div>
                    <h4 className="text-black font-[Public_Sans] text-2xl font-semibold leading-[34px] mb-2">Universal Skills</h4>
                    <div className="flex flex-wrap gap-2">
                        {[
                            "Communication",
                            "Creativity",
                            "Critical Thinking",
                            "Collaboration",
                            "Character & Faith",
                        ].map((skill) => (
                            <span
                                key={skill}
                                className="rounded-full border px-3 py-1 text-[#212B36] font-[Public_Sans] text-base font-normal leading-[30px]"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Checkpoints */}
                <div>
                    <h4 className="text-black font-[Public_Sans] text-2xl font-semibold leading-[34px] mb-2">Checkpoints</h4>
                    <ul className="list-disc list-inside space-y-1 text-[#212B36] font-[Public_Sans] text-base font-normal leading-[30px]">
                        <li>Weeks 5 – Inquiry and exploration progress check</li>
                        <li>Weeks 6–10 – Project development, presentation, and growth</li>
                    </ul>
                </div>
            </div>
        ),
    },
];

export default function LearningProgramSummary() {
    return (
        <Container>
            <Accordion
                type="single"
                collapsible
                defaultValue="item-0"
                className="mb-8 w-full space-y-2 "
            >
                {items.map(({ title, content }, index) => (
                    <AccordionItem
                        key={index}
                        value={`item-${index}`}
                        className="rounded-md border px-4 "
                    >
                        <AccordionPrimitive.Header className="flex">
                            <AccordionPrimitive.Trigger className="flex flex-1 items-center justify-between py-4 transition-all  [&[data-state=open]>svg]:rotate-180 text-Primary font-[Public_Sans] text-2xl font-medium leading-[34px] cursor-pointer">
                                {title}
                                <SlArrowDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 " />
                            </AccordionPrimitive.Trigger>
                        </AccordionPrimitive.Header>
                        <AccordionContent className="pt-4">
                            {content}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </Container>
    );
}
