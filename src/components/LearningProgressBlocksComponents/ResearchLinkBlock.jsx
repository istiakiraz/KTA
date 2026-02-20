import React from "react";
import Container from "../Common/Container";
import { Link } from "react-router-dom";
import { Link2 } from "lucide-react";

export default function ResearchLinkBlock() {
  const contents = [
    {
        title: "How Do Eyes Work? (NASA Kids)",
        link: "#"
    },
    {
        title: "Light Experiments at Home",
        link: "#"
    },
    {
        title: "Prisms and Rainbows Video",
        link: "#"
    },
    {
        title: "Bible Verses About Light",
        link: "#"
    },
  ]

  return (
    <div className="w-full bg-white">
      <Container>
        <div className="">
          <div className="bg-white shadow-sm border border-[#DFE3E8] rounded-lg overflow-hidden">
            {/* Badges */}
            <div className="flex gap-2 p-6 bg-[#F9FAFB] px-6 py-8 border-b border-b-[#DFE3E8]">
              <span
                className={`px-4 py-2 rounded-md font-medium bg-blue-100 text-blue-700`}
              >
                Block 5
              </span>

              <span
                className={`px-4 py-2 rounded-md font-medium bg-purple-100 text-purple-700`}
              >
                Research Resources Link
              </span>
            </div>

            {/* Content */}

            <div className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Safe Clickable Resources</h2>
                
                <div className="grid grid-cols-2 gap-5">
                    {
                        contents?.map((content, idx) => <Link key={idx} to={content?.link} className="text-gray-700 leading-relaxed flex items-center gap-4 py-2 px-6 rounded-lg border border-[#DFE3E8]">
                            <span><Link2/></span>
                            <span>{content?.title}</span>
                        </Link>)
                    }
                </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
