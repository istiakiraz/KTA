import { Outlet, ScrollRestoration } from "react-router-dom";
import Footer from "../../shared/Footer";
import ParentDashBoardHeader from "../../shared/ParentDashBoardHeader";

export default function ParentDashboardLayout() {
  return (
    <div className="max-w-475 mx-auto">
      <ScrollRestoration />
      <div className="sticky z-50 top-0 ">
        <ParentDashBoardHeader />
      </div>
      <Outlet />
      <Footer />
    </div>
  );
}
