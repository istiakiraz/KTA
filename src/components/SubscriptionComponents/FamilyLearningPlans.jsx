import React from 'react';
import { Check } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

const PLAN_DATA = {
  AUD: {
    price: "$45",
    tokenPrice: "$110 AUD",
    growthPrice: "$210 AUD",
    proPrice: "$280 AUD",
    subtext: "A simple monthly plan with local AU pricing."
  },
  USD: {
    price: "$30",
    tokenPrice: "$75 USD",
    growthPrice: "$140 USD",
    proPrice: "$190 USD",
    subtext: "A simple monthly plan with local US pricing."
  }
};

export default function FamilyLearningPlans() {
  return (
    <div className="w-10/12 2xl:w-8/12 mx-auto py-12 ">
      <div className="text-center mb-10 space-y-4">
        <h1 className="text-4xl font-medium text-primary">Flexible Family Learning Plans</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          A simple, family-first way to explore courses, classes, and resources — using monthly learning tokens 
          that roll over as your child grows.
        </p>
      </div>

      <Tabs defaultValue="AUD" className="w-full flex flex-col  items-center">
        <TabsList className="border  p-5! px-2!  rounded-md mb-4">
          <TabsTrigger value="AUD" className="px-6 py-4! cursor-pointer data-[state=active]:bg-primary  data-[state=active]:text-white rounded-sm font-bold transition-all">
            AUD
          </TabsTrigger>
          <TabsTrigger value="USD" className="px-6 py-4! cursor-pointer data-[state=active]:bg-primary data-[state=active]:text-white rounded-sm font-bold transition-all">
            USD
          </TabsTrigger>
        </TabsList>

        {Object.entries(PLAN_DATA).map(([currency, data]) => (
          <TabsContent key={currency} value={currency} className="w-full mt-0">
            <p className="text-center text-gray-400 text-sm mb-10">{data.subtext}</p>
            
            <div className="grid md:grid-cols-2 gap-8 items-start">
              {/* Left Card: Family Flex */}
              <div className="bg-white border border-gray-200 rounded-[32px] p-10  space-y-6">
                <h2 className="text-2xl font-medium text-primary">Family Flex ({currency})</h2>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-primary">{data.price}</span>
                  <span className="text-gray-500 font-medium">/ month</span>
                </div>
                <p className="font-bold text-primary">120 tokens every month</p>
                
                <div className="bg-[#f8fafc] p-6 rounded-2xl text-[13px] text-gray-600 leading-relaxed">
                  Give your family flexible access to classes, downloads, and resources across KTA+. 
                  Tokens roll over for up to 12 months and can be shared across your family.
                </div>

                <ul className="space-y-4">
                  {[
                    "120 tokens per month",
                    "12-month rollover policy",
                    "Shared family token wallet",
                    "Access to independent courses, downloads & teacher marketplace",
                    "Cancel anytime"
                  ].map((text, i) => (
                    <li key={i} className="flex items-start gap-3 text-[14px] text-gray-700 font-medium">
                      <div className="mt-0.5 bg-primary rounded-full p-0.5">
                        <Check className="text-white" size={12} strokeWidth={4} />
                      </div>
                      {text}
                    </li>
                  ))}
                </ul>

                <Button className="w-full  py-7 rounded-xl text-md font-bold transition-all">
                  Subscribe & Get 120 Tokens
                </Button>
              </div>

              {/* Right Card: Need More Tokens? */}
              <div className=" border border-gray-200 rounded-[32px] p-10  space-y-8 h-full flex flex-col">
                <div className="space-y-4">
                  <h2 className="text-2xl font-medium text-primary">Need More Tokens?</h2>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Top up anytime — perfect for active learners, siblings, or special events.
                  </p>
                </div>

                <div className="overflow-hidden border border-gray-50 rounded-2xl">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#fbfcfd] border-b border-gray-50">
                      <tr>
                        <th className="px-6 py-4 font-bold text-gray-500">Pack</th>
                        <th className="px-6 py-4 font-bold text-gray-500 text-center">Tokens</th>
                        <th className="px-6 py-4 font-bold text-gray-500 text-center">Validity</th>
                        <th className="px-6 py-4 font-bold text-gray-500 text-right">Price</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {[
                        { name: "Starter Pack", tokens: 160, validity: "1 month", price: data.tokenPrice },
                        { name: "Growth Pack", tokens: 320, validity: "2 month", price: data.growthPrice },
                        { name: "Pro Pack", tokens: 450, validity: "3 month", price: data.proPrice }
                      ].map((pack, i) => (
                        <tr key={i} className="text-primary font-medium">
                          <td className="px-6 py-5 text-gray-500">{pack.name}</td>
                          <td className="px-6 py-5 text-center">{pack.tokens}</td>
                          <td className="px-6 py-5 text-center">{pack.validity}</td>
                          <td className="px-6 py-5 text-right font-bold">{pack.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-auto pt-6">
                  <Button variant="outline" className="w-full border-gray-200 text-gray-600 py-6 rounded-xl font-bold hover:bg-gray-50 transition-all">
                    Buy More Tokens
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}