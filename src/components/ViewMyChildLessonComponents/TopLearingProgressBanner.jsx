import React from "react";
import { useLocation } from "react-router-dom";
import Container from "../Common/Container";
import LefSVG from './../Svg/LefSVG';

export default function TopLearingProgressBanner() {
  const location = useLocation();
  const item = location.state?.item;
  const childFirstName = item?.childName?.split(" ")[0] || "Sarah";
  return (
    <div className="bg-[#F7F7F7] py-8 ">
      <Container>
        <div className="flex items-center gap-4">
          <div className="w-22 h-22 bg-white rounded-full shadow-sm flex items-center justify-center p-3 text-green-500">
            <LefSVG />
          </div>
          <div>
            <h2 className="text-Primary font-[Public_Sans] text-[40px] font-bold leading-[60px]">
              {childFirstName} Learning Progress
            </h2>
            <p className="text-[#2B3232] font-[Public_Sans] text-xl font-normal leading-[30px]">
              See how {childFirstName} is growing, learning, and completing{" "}
              {childFirstName === "Sarah" ? "her" : "their"} enrolled programs
              and courses.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
