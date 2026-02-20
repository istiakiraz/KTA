import React from "react";
import avatarImg from "../../../assets/Img/avator10.png";
import { Check, ChevronDown, Dot, Plus } from "lucide-react";
import { Button } from "../../../components/ui/button";
import TaskSvg from "../../../components/Svg/TaskSvg";
import Recommended from "../../../components/ParentLandingPageComponents/RecommendedSection";
import CTASection from "../../../components/ParentLandingPageComponents/CTASection";
import NewsletterSection from "../../../components/ParentLandingPageComponents/NewsletterSection";

export default function ParentLandingPage() {
  return (
    <section className="mb-20">
      {/* section header */}

      <div className="bg-[#F7F7F7] py-8">
        <div className="2xl:w-8/12 flex justify-between items-center  mx-auto w-10/12 ">
          <div className="flex gap-3 items-center">
            <img src={avatarImg} alt="demo img" />
            <div>
              <div className="flex items-center mb-2 gap-2">
                <p className="text-2xl">Sarah Jones</p>
                <p className="bg-[#dff1df] rounded-2xl flex items-center px-2 gap-1 text-sm justify-center py-1.5 ">
                  Consent{" "}
                  <span className="rounded-full bg-green-500 p-0.5 inline-block">
                    <Check color="white" size={12} />
                  </span>{" "}
                </p>
              </div>

              <div className="flex items-center">
                <p>Age 8</p>
                <Dot />
                <p>Kindergarten</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button className="py-5 cursor-pointer " variant="outline">
              Switch Child <ChevronDown />
            </Button>

            <Button className="py-5 cursor-pointer " variant="outline">
              {" "}
              <Plus /> Add Another Child
            </Button>
          </div>
        </div>
      </div>

      <div className="2xl:w-8/12 mx-auto w-10/12 py-10 ">
        {/* task section */}
        <>
          <h2 className="text-3xl font-medium mb-2">Upcoming Tasks</h2>
          <p className="text-gray-600">
            Stay on track with your child’s upcoming lessons and activities.
          </p>

          <div className="flex flex-col items-center justify-center py-10 rounded-2xl border border-gray-200 my-10 text-center ">
            <TaskSvg />
            <h4 className="text-2xl mt-6 mb-2">No Upcoming Tasks</h4>
            <p className="text-gray-600">
              Your child has no tasks due at the moment. Check back later for
              updates.
            </p>
          </div>
        </>

        <Recommended/>

        <CTASection/>

        <NewsletterSection/>


      </div>
    </section>
  );
}
