import React from "react";
import Container from "../Common/Container";

export default function ParentSettingsTopBanner() {
  return (
    <div className="bg-[#F7F7F7] py-8 ">
      <Container>
        <div className="">
          <h2 className="text-Primary font-[Public_Sans] text-[40px] font-bold leading-15">
            Settings
          </h2>
          <p className="text-[#2B3232] font-[Public_Sans] text-xl font-normal leading-7.5">
            Manage your account, learners, and community preferences
          </p>
        </div>
      </Container>
    </div>
  );
}
