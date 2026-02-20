import React from "react";
import EmergencySvg from "../Svg/EmergencySvg";
import { Phone } from "lucide-react";

export default function EmergencyInfoSection() {
  return (
    <div>
      <h3 className="text-3xl font-medium text-primary mb-2">
        Emergency & Escalation Information
      </h3>
      <p className="text-gray-400">
        Know how to report urgent matters and who to contact for different types
        of issues
      </p>

      {/*  Information */}

      <div className="bg-red-50 border flex items-start gap-4 border-red-200 p-6 py-10 rounded-2xl my-4 ">
        <span className="inline-block rounded-full bg-red-100 p-2">
          <EmergencySvg />
        </span>
        <div>
          <h3 className="font-medium mb-1">
            When to Contact Emergency Services
          </h3>
          <p className="text-gray-400">
            If your child is in immediate danger, please contact your local
            emergency number right away. Online reports may take time to
            process.
          </p>

          <div className="w-full bg-gray-50 border flex items-center rounded-md py-3 px-4 my-4">
            <span className="flex items-center text-gray-600 border-r pr-5 border-red-700 gap-3">
              {" "}
              <Phone size={20} color="gray" /> Australia Number: 099821
            </span>
            <span className="flex items-center text-gray-600 pl-5 gap-3">
              {" "}
              <Phone size={20} color="gray" /> United States Number: 099821
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
