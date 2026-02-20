import React from "react";
import Container from "../Common/Container";
import photo from "../../assets/Img/Join_pic.png"

export default function IProjectProgramDetailsHero() {
  return (
    <div className="w-full bg-white py-14">
      <Container className="">
        <div className="relative w-full h-100 rounded-3xl overflow-hidden">
          {/* Background Image */}
          <img
            src={photo}
            alt="Student raising hand"
            className="w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/80 bg-opacity-40"></div>

          {/* Content */}
          <div className="absolute inset-0 flex flex-col gap-4 justify-center px-8 md:px-16">
            {/* Logo */}
            <div className="mb-4">
              <div className="w-16 h-16 text-white font-extrabold text-[62px] italic rounded-xl flex items-center justify-center">
                <span>P</span>
              </div>
            </div>

            {/* Badge */}
            <div className="">
              <span className="inline-block bg-[#FFFFFF4D] bg-opacity-60 text-white text-xs px-3 py-1 rounded-full">
                Featured Program
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-white text-3xl md:text-5xl font-bold leading-tight">
              Let's Discover the Exceptional in You
            </h1>
          </div>
        </div>
      </Container>
    </div>
  );
}
