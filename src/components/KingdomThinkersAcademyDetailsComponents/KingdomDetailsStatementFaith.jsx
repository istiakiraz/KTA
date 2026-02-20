import React from 'react'
import Container from '../Common/Container';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { CircleMinus, CirclePlus } from 'lucide-react'

const beliefs = [
    {
        id: 1,
        title: "The Triune God",
        description: "One true God: Father, Son, and Holy Spirit — alone worthy of worship.",
    },
    {
        id: 2,
        title: "Scripture",
        description: "Infallible in the original manuscripts; historically trustworthy.",
    },
    {
        id: 3,
        title: "Atonement",
        description: "Jesus' death fully atones for sin.",
    },
    {
        id: 4,
        title: "Salvation",
        description: "By grace through faith in Christ alone; new birth by repentance and faith.",
    },
    {
        id: 5,
        title: "Humanity & the Fall",
        description: "All have sinned; none can justify themselves before a perfect God.",
    },
    {
        id: 6,
        title: "Return of Christ",
        description: "Pre-millennial return; Christ will reign on earth.",
    },
];

export default function KingdomDetailsStatementFaith() {
    return (
        <div className="bg-white py-12">
            <Container>
                {/* Header */}
                <div className="flex items-start justify-between mb-8 gap-4 flex-wrap">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-1">Statement of Faith (summary)</h2>
                        <p className="text-gray-500 text-sm">
                            A concise overview of our convictions. Read the full version on the Beliefs page.
                        </p>
                    </div>
                    <button className="bg-gray-900 text-white text-sm px-5 py-2.5 rounded-lg hover:bg-gray-700 transition whitespace-nowrap">
                        Read full Statement
                    </button>
                </div>

                {/* Grid with Accordions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {beliefs.map((belief) => (
                        <Accordion key={belief.id} type="single" collapsible>
                            <AccordionItem 
                                value={`item-${belief.id}`}
                                className="border border-gray-200 rounded-xl"
                            >
                                <AccordionTrigger className="px-5 py-5 font-semibold text-gray-900 text-base hover:no-underline [&>svg]:hidden">
                                    <div className="flex items-center justify-between w-full">
                                        <span>{belief.title}</span>
                                        <CircleMinus className="h-5 w-5 text-gray-400 shrink-0 transition-transform duration-200 group-data-[state=open]:hidden!" />
                                        <CirclePlus className="h-5 w-5 text-gray-400 shrink-0 transition-transform duration-200 hidden group-data-[state=open]:block!" />
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="px-5 pb-5 pt-0 text-gray-500 text-base leading-relaxed">
                                    {belief.description}
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    ))}
                </div>
            </Container>
        </div>
    );
}