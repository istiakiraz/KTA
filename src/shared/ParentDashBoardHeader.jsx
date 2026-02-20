import React from "react";
import KTALogo from "../assets/Img/kta-logo.svg";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import CartSvg from "../components/Svg/CartSvg";
import CommunitySvg from "../components/Svg/CommunitySvg";
import TokenSvg from "../components/Svg/TokenSvg";
import HomeSvg from "../components/Svg/HomeSvg";
import NotificationSvg from "../components/Svg/NotificationSvg";
import MessageSvg from "../components/Svg/MessageSvg";
import userImg from "../assets/Img/demoUserImg.png";
import { Calendar, ChevronDown, Menu, Wallet } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import CalendarSvg from "../components/Svg/CalendarSvg";
import ResourceSvg from "../components/Svg/ResourceSvg";
import ConsentSvg from "../components/Svg/ConsentSvg";
import WalletSvg from "../components/Svg/WalletSvg";
import SubscriptionSvg from "../components/Svg/SubscriptionSvg";
import MediaSvg from "../components/Svg/MediaSvg";
import ShopSvg from "../components/Svg/ShopSvg";
import SettingSvg from "../components/Svg/SettingSvg";
import PoliciesSvg from "../components/Svg/PoliciesSvg";
import HelpSvg from "../components/Svg/HelpSvg";
import LogoutSvg from "../components/Svg/LogoutSvg";

export default function ParentDashBoardHeader() {
  // menu items
  const menuItems = [
    {
      label: "Enrolled",
      icon: CalendarSvg,
      href: "/parent/enrolled",
    },
    {
      label: "Resource Library",
      icon: ResourceSvg,
      href: "/parent/resources",
    },
    {
      label: "Consent",
      icon: ConsentSvg,
      href: "/parent/consent",
    },
    {
      label: "Token Wallet",
      icon: WalletSvg,
      href: "/parent/token-wallet",
    },
    {
      label: "Subscription",
      icon: SubscriptionSvg,
      href: "/parent/subscription",
    },
    {
      label: "Media Hub",
      icon: MediaSvg,
      href: "/media",
    },
    {
      label: "Shop",
      icon: ShopSvg,
      href: "/parent/dashboard/shop",
    },

    // separator
    { type: "separator" },

    {
      label: "Settings",
      icon: SettingSvg,
      href: "/settings",
    },
    {
      label: "Policies & Guidelines",
      icon: PoliciesSvg,
      href: "/parent/policies",
    },
    {
      label: "Help & Support",
      icon: HelpSvg,
      href: "/parent/help-and-support",
    },
    {
      label: "Logout",
      icon: LogoutSvg,
      href: "/logout",
    },
  ];

  return (
    <div className=" shadow-gray-100 bg-white/50 backdrop-blur-md shadow-lg">
      <div className="w-11/12 flex items-center justify-between 2xl:w-9/12 mx-auto py-5">
        {/* logo */}
        <Link to="/">
          <img className="max-w-28" src={KTALogo} alt="KTA logo" />
        </Link>

        {/* navigate btn */}

        <div className="flex gap-4 items-center">
          <Button
            className="rounded-4xl cursor-pointer shadow-none px-6  py-5"
            variant="outline"
          >
            <CartSvg />
            Marketplace
          </Button>

          <Button
            className="rounded-4xl cursor-pointer shadow-none px-6  py-5"
            variant="outline"
          >
            <CommunitySvg />
            Community
          </Button>

          <Button
            className="rounded-4xl cursor-pointer shadow-none px-6  py-5"
            variant="outline"
          >
            <TokenSvg />
            120 Tokens
          </Button>

          <Button
            className="rounded-4xl cursor-pointer shadow-none px-2 py-5"
            variant="outline"
          >
            <HomeSvg />
          </Button>

          <Button
            className="rounded-4xl cursor-pointer shadow-none px-2 py-5"
            variant="outline"
          >
            <NotificationSvg />
          </Button>

          <Button
            className="rounded-4xl cursor-pointer shadow-none px-2 py-5"
            variant="outline"
          >
            <MessageSvg />
          </Button>
          <Button
            className="rounded-4xl cursor-pointer shadow-none px-2 py-5"
            variant="outline"
          >
            <img src={userImg} alt="demo user img" className="w-6" />
          </Button>

          <div className="flex items-center gap-0.5">
            <p>Karl Hick</p>
            <ChevronDown />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger className="focus:outline-none!">
              {" "}
              <Button
                className="rounded-4xl cursor-pointer shadow-none px-2 py-5"
                variant="outline">
                <Menu />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="px-4! py-2">
              {menuItems.map((item, idx) => {
                if (item.type === "separator") {
                  return <DropdownMenuSeparator key={idx} />;
                }

                const Icon = item.icon;
                return (
                  <DropdownMenuItem key={item.label} asChild>
                    <Link to={item.href} className="flex items-center cursor-pointer gap-2">
                      <Icon />
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
