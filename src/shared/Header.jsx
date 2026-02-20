import React from "react";
import KTALogo from "../assets/Img/kta-logo.svg";
import { Link, useLocation } from "react-router-dom";
import { Button } from "../components/ui/button";

export default function Header() {
  const location = useLocation();

  const isRegisterPage = location.pathname === "/auth/register";

  return (
    <div className=" shadow-gray-100 bg-white/50 backdrop-blur-md shadow-lg">
      <div className="w-11/12 flex items-center justify-between 2xl:w-9/12 mx-auto py-5">
        {/* logo */}
        <Link to="/">
          <img className="max-w-28" src={KTALogo} alt="KTA logo" />
        </Link>

        {/* auth btn */}

        {!isRegisterPage && (
          <div className="flex gap-4 items-center">
            <Button
              className="rounded-4xl cursor-pointer shadow-none px-6 text-lg py-6"
              variant="outline"
            >
              Log in
            </Button>
            <Button className="rounded-4xl cursor-pointer shadow-none px-6 text-lg py-6">
              Join Now
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
