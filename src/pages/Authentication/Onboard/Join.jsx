import React from "react";
import FamilyImg from "../../../assets/Img/Join_pic.png";
import { Button } from "../../../components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { Dot } from "lucide-react";

// shadcn dialog
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../components/ui/dialog";
import AustraliaFlag from "../../../assets/Img/AustraliaFlag.svg";
import UnitedStatesFlag from "../../../assets/Img/United_States_Flag.svg";

export default function Join() {
  const navigate = useNavigate();

  const handleCountrySelect = (country) => {
    navigate("/parent/on-board", {
      state: { country },
    });
  };

  return (
    <section className="w-11/12 mx-auto py-16 lg:pb-32 max-w-3xl">
      <div className="flex flex-col items-center text-center justify-center">
        <img className="rounded-2xl" src={FamilyImg} alt="family img" />

        <h1 className="text-3xl mt-5 text-primary font-bold">Join KTA+</h1>

        <p className="text-xl my-2 text-green-500">
          Faith, Family & Future Learning
        </p>

        <p className="text-gray-500 text-xl">
          Welcome to your comprehensive parent dashboard. Manage your children's
          educational journey, track progress, and connect with our learning
          community.
        </p>

        {/* Get Started → dialog */}
        <Dialog>
          <DialogTrigger asChild>
            <Button className="max-w-96 my-12 cursor-pointer text-lg py-6 w-full">
              Get Started
            </Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-center text-2xl">
                Select Your Country
              </DialogTitle>
            </DialogHeader>

            <div className="flex flex-col gap-4 mt-6">
              <Button
                variant="outline"
                className="py-6 overflow-hidden relative cursor-pointer text-lg"
                onClick={() => handleCountrySelect("AUS")}
              >
                <img
                  className="min-w-full opacity-50 z-0 min-h-full absolute"
                  src={AustraliaFlag}
                  alt="Australia Flag"
                />
                <div className="w-full h-full absolute z-5 bg-primary/90"></div>
                <span className="relative z-10  text-white"> Australia </span>
              </Button>

              <Button
                variant="outline"
                className="py-6 cursor-pointer overflow-hidden relative  text-lg"
                onClick={() => handleCountrySelect("US")}
              >
                <img
                  className="min-w-full opacity-50 z-0 min-h-full absolute"
                  src={UnitedStatesFlag}
                  alt="United States Flag"
                />
                <div className="w-full h-full absolute z-5 bg-primary/90"></div>
                <span className="relative z-10  text-white">
                  United States{" "}
                </span>
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* log in btn */}

        <p className="text-gray-500 text-xl">
          Already have an account?{" "}
          <Link className="text-primary underline">Log in Now</Link>
        </p>

        <div className="flex mt-12 text-gray-400 items-center">
          <p>Secure</p>
          <Dot />
          <p>Compliant</p>
          <Dot />
          <p>Family-Focused</p>
        </div>
      </div>
    </section>
  );
}
