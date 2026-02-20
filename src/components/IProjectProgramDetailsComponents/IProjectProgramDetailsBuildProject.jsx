import React from "react";
import Container from "../Common/Container";
import { Link } from "react-router-dom";

export default function IProjectProgramDetailsBuildProject() {
  return (
    <div className="bg-white py-12">
      <Container>
        <div className="border border-[#DFE3E8] rounded-2xl py-14">
          <h2 className="text-4xl font-semibold leading-relaxed text-Text text-center">
            Start Building Your iProject Today
          </h2>
          <p className="text-center max-w-4xl mx-auto text-lg text-gray-600 leading-relaxed">
            Create a customized learning pathway designed around your child's
            interests, strengths, and goals.
          </p>

          {/* Button */}
          <div className="flex items-center justify-center mt-8">
            <Link
              className="shrink-0 bg-gray-900 text-white text-base font-medium px-4 py-2 rounded-lg hover:bg-gray-700 transition whitespace-nowrap"
            >
              Build Your iProject
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
