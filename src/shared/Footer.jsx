import React from "react";
import KTALogo from "../assets/Img/KTA_white_logo.png";
import { Link } from "react-router-dom";
import FacebookSvg from "../components/Svg/FacebookSvg";
import AppleStoreSvg from "../components/Svg/AppleStoreSvg";
import GoogleAppStoreSvg from "../components/Svg/GoogleAppStoreSvg";
import InstagramSvg from "../components/Svg/InstagramSvg";
import XSvg from "../components/Svg/XSvg";
import LinkedinSvg from "../components/Svg/LinkedinSvg";

export default function Footer() {
  return (
    <footer className=" bg-primary  py-10 lg:pt-20 w-full text-white">
      <div className="w-11/12 2xl:w-9/12 mx-auto">
        <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-500/30 pb-6">
          <div className="md:max-w-xl">
            <img className="max-w-28" src={KTALogo} alt="logo" />
            <p className="mt-6 font-light text-lg">
              KTA+ is owned by KTA Group Australia Pty Ltd. Programs in AU are
              run and licensed via The Transformation Network Ltd (registered
              charity). Programs in the US are run and licensed via The
              Transformation Network LLC
            </p>
          </div>
          <div className="flex-1 flex items-start md:justify-end gap-20">
            <div>
              <h2 className="font-semibold text-lg mb-5 ">Legal</h2>
              <ul className=" space-y-3">
                <li>
                  <Link>Privacy US</Link>
                </li>
                <li>
                  <Link>Terms of Service</Link>
                </li>
                <li>
                  <Link>Privacy AU</Link>
                </li>
                <li>
                  <Link>ESA Policy</Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="font-semibold text-lg mb-5">Contact Us</h2>
              <div className="flex flex-col space-y-2">
                <Link>Support</Link>
                <Link>Partnerships</Link>
              </div>

              <div className="flex my-4 gap-4 items-center">
                <Link>
                  <FacebookSvg />
                </Link>
                <Link>
                  <InstagramSvg />
                </Link>
                <Link>
                  <XSvg />
                </Link>
                <Link>
                  <LinkedinSvg />
                </Link>
              </div>

              <div className="flex items-center gap-2">
                <Link>
                  <AppleStoreSvg />
                </Link>

                <Link>
                  <GoogleAppStoreSvg />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <p className="pt-4 text-center text-xs md:text-sm pb-5">
          © 2025 KTA Group Australia Pty Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
