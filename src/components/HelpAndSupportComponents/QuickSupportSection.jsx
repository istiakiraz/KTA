import React from "react";
import SupportSvg from "../Svg/SupportSvg";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import ReportSvg from "../Svg/ReportSvg";
import PoliciesWhiteSvg from "../Svg/PoliciesWhiteSvg";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import SubmitIssueModal from "./SubmitIssueModal";
import ReportSafetyConcernModal from "./ReportSafetyConcernModal";

export default function QuickSupportSection() {
  return (
    <div className="my-20">
      <h3 className="text-3xl font-medium">Quick Support Options</h3>
      <hr className="my-8" />

      {/* support box */}
      <div className="flex justify-between ">
        <div className="flex flex-col text-center items-center justify-center p-8 space-y-3 w-fit border rounded-md">
          <span className="inline-block bg-blue-500 px-2.5 rounded-md p-2">
            <SupportSvg />
          </span>
          <h5>Contact Support</h5>
          <p className="max-w-80 text-gray-400">
            For technical issues, billing questions, or course access problems.
          </p>

          <Dialog>
            <DialogTrigger className="text-blue-500 cursor-pointer hover:underline flex items-center gap-1">
              {" "}
              Submit an Issue <ChevronRight size={20} />
            </DialogTrigger>
            <DialogContent className="2xl:min-w-3xl" >
              <SubmitIssueModal />
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex flex-col text-center items-center justify-center p-8 space-y-3 w-fit border rounded-md">
          <span className="inline-block bg-red-500 px-2.5 rounded-lg shadow p-2">
            <ReportSvg />
          </span>
          <h5>Report a Safety Concern</h5>
          <p className="max-w-80 text-gray-400">
            Share any concern related to student safety or wellbeing.
          </p>

          <Dialog>
            <DialogTrigger className="text-red-500 hover:underline cursor-pointer flex items-center gap-1">
              {" "}
              Report Now <ChevronRight size={20} />
            </DialogTrigger>
            <DialogContent className="2xl:min-w-3xl h-10/12  overflow-y-scroll chat" >
              <ReportSafetyConcernModal />
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex flex-col text-center items-center justify-center p-8 space-y-3 w-fit border rounded-md">
          <span className="inline-block bg-linear-to-tl from-orange-600 to-orange-300 px-2.5 rounded-lg p-2">
            <PoliciesWhiteSvg />
          </span>
          <h5>Policies & Guidelines</h5>
          <p className="max-w-80 text-gray-400">
            View parent handbook, code of conduct, privacy policies, safety
            rules, and withdrawal terms.
          </p>
          <Link to="/parent/policies" className="text-orange-500 hover:underline flex items-center gap-1">
            Submit an Issue <ChevronRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
}
