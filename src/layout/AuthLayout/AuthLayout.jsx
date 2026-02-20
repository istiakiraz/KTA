import { Outlet, ScrollRestoration } from "react-router-dom";
import Header from "../../shared/Header";
import Footer from "../../shared/Footer";

export default function AuthLayout() {
  return (
    <div>
      <>
      <ScrollRestoration />
        <div className="sticky z-50 top-0 " ><Header /></div>
        <Outlet />
        <Footer />
      </>
    </div>
  );
}
