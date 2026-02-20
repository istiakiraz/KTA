import React from "react";
import { Info } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const ECONOMY_DATA = {
  USD: {
    baseline: "Baseline: 1 token $5 USD. Tokens roll over for up to 12 months.",
    rows: [
      {
        option: "Independent Course (Short)",
        cost: "1",
        value: "~$15",
        notes: "2 — 3 hours of self-guided lessons",
      },
      {
        option: "Group Class (Live, 30 — 60m)",
        cost: "3",
        value: "~$5",
        notes: "Teacher-led small group",
      },
      {
        option: "1:1 Mentoring / Tutoring (45-60m)",
        cost: "4-5",
        value: "~$20-25",
        notes: "Personalised mentoring or tutoring",
      },
      {
        option: "Mini Resource / Download",
        cost: "0.25-0.5",
        value: "~$1-2.50",
        notes: "Worksheets, devotionals, or printables",
      },
      {
        option: "Full Resource Pack / Guide",
        cost: "1-2",
        value: "~$5-10",
        notes: "Multi-week unit or curriculum pack",
      },
      {
        option: "Masterclass / Live Event",
        cost: "2",
        value: "~$10",
        notes: "Guest speaker or special event",
      },
      {
        option: "Community Challenge / Club Access",
        cost: "1",
        value: "~$5",
        notes: "Short-term peer or community activity",
      },
      {
        option: "Add-on Session (within Premium)",
        cost: "2",
        value: "~$10",
        notes: "Optional 30-minute mentoring add-on",
      },
    ],
  },
  AUD: {
    baseline:
      "Baseline: 1 token $7.50 AUD. Tokens roll over for up to 12 months.",
    rows: [
      {
        option: "Independent Course (Short)",
        cost: "1",
        value: "~$22",
        notes: "2 — 3 hours of self-guided lessons",
      },
      {
        option: "Group Class (Live, 30 — 60m)",
        cost: "3",
        value: "~$8",
        notes: "Teacher-led small group",
      },
      {
        option: "1:1 Mentoring / Tutoring (45-60m)",
        cost: "4-5",
        value: "~$30-35",
        notes: "Personalised mentoring or tutoring",
      },
      {
        option: "Mini Resource / Download",
        cost: "0.25-0.5",
        value: "~$1.50-3.50",
        notes: "Worksheets, devotionals, or printables",
      },
      {
        option: "Full Resource Pack / Guide",
        cost: "1-2",
        value: "~$7-15",
        notes: "Multi-week unit or curriculum pack",
      },
      {
        option: "Masterclass / Live Event",
        cost: "2",
        value: "~$15",
        notes: "Guest speaker or special event",
      },
      {
        option: "Community Challenge / Club Access",
        cost: "1",
        value: "~$8",
        notes: "Short-term peer or community activity",
      },
      {
        option: "Add-on Session (within Premium)",
        cost: "2",
        value: "~$15",
        notes: "Optional 30-minute mentoring add-on",
      },
    ],
  },
};

export default function KTATokenEconomy() {
  return (
    <div className=" w-10/12 mx-auto 2xl:w-8/12  py-12 space-y-8">
      {/* Header Section */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-medium text-primary">
          KTA+ Token Economy
        </h1>
        <Tabs
          defaultValue="USD"
          className="w-full flex flex-col items-center pt-4"
        >
          <TabsList className=" p-5! px-2!  border rounded-lg">
            <TabsTrigger
              value="AUD"
              className="px-6 py-4! cursor-pointer data-[state=active]:bg-primary  data-[state=active]:text-white rounded-sm font-bold transition-all"
            >
              AUD
            </TabsTrigger>
            <TabsTrigger
              value="USD"
              className="px-6 py-4! cursor-pointer data-[state=active]:bg-primary data-[state=active]:text-white rounded-sm font-bold transition-all"
            >
              USD
            </TabsTrigger>
          </TabsList>

          {Object.entries(ECONOMY_DATA).map(([currency, data]) => (
            <TabsContent
              key={currency}
              value={currency}
              className="w-full mt-6 space-y-8"
            >
              <p className="text-gray-600 text-sm">{data.baseline}</p>

              {/* Table Section */}
              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <Table>
                  <TableHeader className="bg-gray-100">
                    <TableRow className="hover:bg-transparent  border-b-gray-100">
                      <TableHead className="px-8 py-5 text-primary text-center font-bold">
                        Learning Option
                      </TableHead>
                      <TableHead className="px-8 py-5 text-primary font-bold text-center">
                        Token Cost
                      </TableHead>
                      <TableHead className="px-8 py-5 text-primary font-bold text-center">
                        Approx. Value
                      </TableHead>
                      <TableHead className="px-8 py-5 text-primary font-bold text-center">
                        Notes
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.rows.map((row, idx) => (
                      <TableRow
                        key={idx}
                        className="border-b-gray-50 last:border-0 hover:bg-gray-50/30 transition-colors"
                      >
                        <TableCell className="px-8 py-5 font-medium text-gray-600">
                          {row.option}
                        </TableCell>
                        <TableCell className="px-8 py-5 text-center text-gray-700 font-semibold">
                          {row.cost}
                        </TableCell>
                        <TableCell className="px-8 py-5 text-center text-gray-500">
                          {row.value}
                        </TableCell>
                        <TableCell className="px-8 py-5 text-gray-400 text-sm">
                          {row.notes}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Bottom Info Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-3  mx-auto px-4">
                  <div className="mt-1 bg-gray-100 rounded-full p-0.5">
                    <Info size={14} className="text-gray-400" />
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed text-left">
                    Teacher marketplace prices may vary within suggested ranges.
                    Display the estimated value alongside tokens for
                    transparency. Premium enrolments (KTA, iProject, Thinkers)
                    use direct checkout.
                  </p>
                </div>

                <div className="bg-gray-100 border border-dashed border-gray-300 rounded-2xl py-4 px-10">
                  <p className="text-[#4a5568] text-sm text-center leading-relaxed">
                    Families on the 120-token plan can typically enjoy 8 — 10
                    group classes , 3 — 4 short courses , 2x1:1 sessions , and
                    20 — 30 downloads per month.
                  </p>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}
