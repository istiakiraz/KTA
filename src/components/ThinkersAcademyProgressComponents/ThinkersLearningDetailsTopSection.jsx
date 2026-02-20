import React, { useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import mentorImg from "@/assets/Img/demoUserImg.png";
import demoVideo from "@/assets/videos/demoVideo.mp4";
import Container from "../Common/Container";
import CakeSvg from "../Svg/CakeSvg";
import ClockSvg from "../Svg/ClockSvg";
import MessageSvg from "../Svg/MessageSvg";
import { Play } from "lucide-react";

export default function ThinkersLearningDetailsTopSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const iframeRef = useRef(null);
  const location = useLocation();
  const item = location.state?.item;
  const isIProject = item?.provider?.name === "iProject International";

  return (
    <div>
      <div className=" py-15">
        <Container>
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            {/* Left Side: Info */}
            <div className="flex-1">
              <h1 className="text-Primary font-[Public_Sans] text-[40px] font-semibold leading-14 mb-5">
                {item?.title ||
                  "Made In His Image: Exploring God's Design in Science"}
              </h1>

              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white font-bold text-lg border p-2 border-gray-100">
                  {item?.provider?.name?.charAt(0)}
                </div>
                <span className="text-Primary font-[Public_Sans] text-[32px] font-medium leading-11.25 ">
                  {item?.provider?.name}
                </span>
              </div>

              <div className="flex items-center gap-8 mb-10">
                <div className="flex items-center gap-2 text-Primary font-[Public_Sans] text-xl font-normal leading-7.5">
                  <CakeSvg size={20} />
                  <span>Ages: 5-18</span>
                </div>
                <div className="flex items-center gap-2 text-Primary font-[Public_Sans] text-xl font-normal leading-7.5">
                  <ClockSvg size={20} />
                  <span>10 Weeks</span>
                </div>
              </div>

              {/* Mentor Section */}
              <div className="flex items-center justify-between gap-12 mb-10">
                <div className="flex items-center gap-4">
                  <img
                    src={mentorImg}
                    alt="Mentor"
                    className="w-14 h-14 rounded-full border-2 border-gray-100 object-cover"
                  />
                  <div>
                    <h4 className="text-Text font-[Public_Sans] text-[32px] font-medium leading-11.25">
                      Annette Black
                    </h4>
                    <p className="text-[#637381] font-[Public_Sans] text-xl font-normal leading-7.5">
                      Mentor
                    </p>
                  </div>
                </div>
                <div className="">
                  <button className="text-Primary font-[Public_Sans] text-xl font-normal leading-7.5 flex py-2.5 px-5 items-center gap-2 rounded-[32px] border border-[#DFE3E8] border-solid bg-[#FFF]">
                    <MessageSvg size={20} />
                    Message
                  </button>
                </div>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap items-center gap-3">
                {!isIProject && (
                  <span className="flex py-1.25 px-3 justify-center items-center gap-2.5 rounded-[39px] bg-[#F2EDFF] text-[#260870] font-[Public_Sans] text-base font-normal leading-6">
                    Premium Program
                  </span>
                )}
                <span className="flex py-1.25 px-3 justify-center items-center gap-2.5 rounded-[39px] bg-[#C2FFD999] text-[#008933] font-[Public_Sans] text-base font-normal leading-6">
                  Active
                </span>
                <div className="flex h-10 py-2.5 px-5 justify-center items-center gap-2.5 rounded-[30px] border border-[#F0F0F0] border-solid text-[#637381] font-[Public_Sans] text-base font-normal leading-6">
                  Duration: {item?.duration}
                </div>
              </div>
            </div>

            {/* Right Side: Video */}
            <div className="lg:w-125 w-full relative group">
              <div className="rounded-3xl overflow-hidden shadow-2xl relative aspect-video lg:aspect-4/3">
                <video
                  ref={iframeRef}
                  className="w-full h-full object-cover"
                  onClick={() => {
                    if (iframeRef.current) {
                      if (isPlaying) {
                        iframeRef.current.pause();
                        setIsPlaying(false);
                      } else {
                        iframeRef.current.play();
                        setIsPlaying(true);
                      }
                    }
                  }}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                >
                  <source src={demoVideo} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {/* Custom Play Button Overlay */}
                {!isPlaying && (
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <button
                      onClick={() => {
                        if (iframeRef.current) {
                          iframeRef.current.play();
                          setIsPlaying(true);
                        }
                      }}
                      className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center ring-2 ring-white/50 hover:scale-110 transition-transform cursor-pointer"
                    >
                      <Play className="w-8 h-8 text-white fill-current" />
                    </button>
                  </div>
                )}
              </div>
              {/* Video caption overlay */}
              <div className="absolute bottom-10 left-8 pointer-events-none">
                <div className="h-0.5 w-8 bg-white mb-2"></div>
                <h3 className="text-white text-3xl font-extrabold tracking-tight underline">
                  KALE KNEALE
                </h3>
                <p className="text-white/80 text-xs font-bold uppercase tracking-widest mt-1">
                  Founder - {item?.provider?.name || "Kingdom Thinkers Academy"}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}
