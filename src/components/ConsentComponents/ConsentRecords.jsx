import React from 'react';
import { AlertCircle, FileText, RefreshCw } from 'lucide-react';
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function ConsentRecords() {
  const consentData = [
    { name: "Jahidul Islam", signedDate: "15-09-2025", status: "Active", expiry: "16-10-2025", statusColor: "bg-[#e8f5e9] text-[#2e7d32]" },
    { name: "Liam Noah", signedDate: "15-09-2025", status: "Needs Renewal", expiry: "16-10-2025", statusColor: "bg-[#fff8e1] text-[#f57f17]" },
    { name: "Emma Grace", signedDate: "15-09-2025", status: "Expiring", expiry: "16-10-2025", statusColor: "bg-[#ffebee] text-[#c62828]" },
  ];

  return (
    <div className="w-10/12 mx-auto 2xl:w-8/12 py-12 space-y-8">
      
      {/* Expiry Alert Section */}
      <div className=" border bg-amber-50 border-[#ffecb3] rounded-2xl p-5 flex items-start gap-4">
        <div className="mt-1">
          <div className="w-6 h-6 rounded-full border-2 border-[#b45309] flex items-center justify-center">
            <span className="text-[#b45309] font-bold text-sm">!</span>
          </div>
        </div>
        <div className="space-y-1">
          <h3 className="text-[#b45309] font-bold text-[15px]">Consent Expiring Soon</h3>
          <p className="text-[#d97706] text-[13px]">
            Liam Noah's Activity Consent expires on Nov 20, 2024. Please renew to avoid service interruption.
          </p>
        </div>
      </div>

      {/* Consent Table Card */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden ">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-b-gray-200">
              <TableHead className="px-8 py-6 text-[#1a2b47] font-bold text-[13px]">Child Name</TableHead>
              <TableHead className="px-8 py-6 text-[#1a2b47] font-bold text-[13px]">Signed Date</TableHead>
              <TableHead className="px-8 py-6 text-[#1a2b47] font-bold text-[13px] text-center">Status</TableHead>
              <TableHead className="px-8 py-6 text-[#1a2b47] font-bold text-[13px]">Expiring Date</TableHead>
              <TableHead className="px-8 py-6 text-[#1a2b47] font-bold text-[13px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {consentData.map((child, idx) => (
              <TableRow key={idx} className="border-b-gray-200 last:border-0 hover:bg-gray-50/30 transition-colors">
                <TableCell className="px-8 py-6 font-medium text-gray-600">{child.name}</TableCell>
                <TableCell className="px-8 py-6 text-gray-500">{child.signedDate}</TableCell>
                <TableCell className="px-8 py-6 text-center">
                  <span className={`${child.statusColor} px-4 py-1.5 rounded-full text-xs`}>
                    {child.status}
                  </span>
                </TableCell>
                <TableCell className="px-8 py-6 text-gray-500">{child.expiry}</TableCell>
                <TableCell className="px-8 py-6">
                  <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" className="h-9 px-4 rounded-lg border-gray-200 text-gray-600 gap-2 text-[12px]">
                      <FileText size={14} /> PDF
                    </Button>
                    <Button variant="outline" size="sm" className="h-9 px-4 rounded-lg border-gray-200 text-gray-600 gap-2 text-[12px]">
                       Update
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}