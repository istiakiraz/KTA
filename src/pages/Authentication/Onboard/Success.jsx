import React, { useEffect } from "react";
import SuccessImg from "../../../assets/Img/SuccessImg.png";
import { Button } from "../../../components/ui/button";
import confetti from "canvas-confetti";
import { Link } from "react-router-dom";

export default function Success() {
  const fireSideCannons = () => {
    const end = Date.now() + 3 * 1000;
    const colors = ["#a786ff", "#fd8bbc", "#eca184", "#f8deb1"];

    const frame = () => {
      if (Date.now() > end) return;

      // left Cannon
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.5 },
        colors: colors,
      });

      // right Cannon
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.5 },
        colors: colors,
      });

      requestAnimationFrame(frame);
    };

    frame();
  };

  useEffect(() => {
    fireSideCannons();
  }, []);

  return (
    <section className="relative w-full py-20 flex items-center justify-center overflow-hidden bg-white">
      {/* content  */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <img src={SuccessImg} alt="Success" className="" />

        <h2 className="text-primary my-6 font-bold text-3xl  tracking-tight">
          Account Created Successfully 🎉
        </h2>

        <p className="max-w-lg mx-auto text-gray-500 ">
          Your parent dashboard is ready. From here you can manage children,
          enrollments, consent, billing, and communications.
        </p>

        <Link className="w-full  max-w-96" to="/parent/dashboard">
          <Button
            // onClick={fireSideCannons}
            className=" py-6 text-lg mt-10 cursor-pointer  w-full "
          >
            Go to Dashboard
          </Button>
        </Link>
      </div>
    </section>
  );
}
