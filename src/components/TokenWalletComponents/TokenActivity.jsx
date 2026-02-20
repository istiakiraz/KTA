import React from 'react';
import { PlusCircle, Video, PlayCircle, Download } from 'lucide-react';
import GreenSterSvg from '../Svg/GreenSterSvg';

const activityData = [
  {
    id: 1,
    title: "Growth Pack Top-Up",
    date: "15 March 2025",
    amount: "+160",
    balance: "280",
    type: "topup",
    icon: <GreenSterSvg />,
    iconBg: "bg-[#f0fdf4]"
  },
  {
    id: 2,
    title: "Group Live: 3rd Grade Math — Fractions",
    date: "15 March 2025",
    amount: "-10",
    balance: "129",
    type: "usage",
    icon: <Video className="text-[#3b82f6]" size={20} />,
    iconBg: "bg-[#eff6ff]"
  },
  {
    id: 3,
    title: "Independent Course: Ancient Egypt",
    date: "15 March 2025",
    amount: "-10",
    balance: "129",
    type: "usage",
    icon: <PlayCircle className="text-[#3b82f6]" size={20} />,
    iconBg: "bg-[#eff6ff]"
  },
  {
    id: 4,
    title: "Science Worksheet Pack: Atoms",
    date: "15 March 2025",
    amount: "-20",
    balance: "120",
    type: "usage",
    icon: <Download className="text-[#3b82f6]" size={20} />,
    iconBg: "bg-[#eff6ff]"
  },
  {
    id: 5,
    title: "Growth Pack Top-Up",
    date: "15 March 2025",
    amount: "+160",
    balance: "280",
    type: "topup",
    icon: <GreenSterSvg />,
    iconBg: "bg-[#f0fdf4]"
  }
];

export default function TokenActivity() {
  return (
    <div className="w-10/12 mx-auto 2xl:w-8/12 p-6  border border-gray-200 rounded-2xl ">
      <h2 className=" font-medium text-primary mb-6">Token Activity & Usage</h2>
      
      <div className="space-y-3">
        {activityData.map((item) => (
          <div 
            key={item.id} 
            className="flex items-center justify-between p-5 border border-gray-200 rounded-2xl hover:bg-gray-50/50 transition-colors"
          >
            {/* Left: Icon and Details */}
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 ${item.iconBg} rounded-xl flex items-center justify-center`}>
                {item.icon}
              </div>
              <div className="space-y-1">
                <h3 className="text-[14px] font-semibold text-primary">
                  {item.title}
                </h3>
                <p className="text-[12px] text-gray-400">
                  {item.date}
                </p>
              </div>
            </div>

            {/* Right: Amounts and Balance */}
            <div className="text-right space-y-1">
              <div className={`text-[14px] font-bold ${
                item.type === 'topup' ? 'text-[#22c55e]' : 'text-[#ef4444]'
              }`}>
                {item.amount}
              </div>
              <div className="text-xs text-gray-600">
                Balance after: {item.balance}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}