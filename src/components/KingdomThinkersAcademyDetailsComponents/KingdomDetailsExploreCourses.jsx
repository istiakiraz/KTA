import React, { useRef, useState } from "react";
import Container from "../Common/Container";
import demoVideo from "@/assets/videos/demoVideo.mp4";
import { useLocation } from "react-router-dom";
import { Play } from "lucide-react";
import { Button } from "../ui/button";

export default function KingdomDetailsExploreCourses() {
  const [isPlaying, setIsPlaying] = useState(false);
  const iframeRef = useRef(null);
  const location = useLocation();
  const item = location.state?.item;

  return (
    <div className="w-full bg-white py-16">
      <Container>
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Left Side: Info */}

          <div className="flex-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white font-bold text-lg border p-2 border-gray-100">
                {item?.provider?.name?.charAt(0) || "K"}
              </div>
              <div>
                <p className="text-Primary font-[Public_Sans] text-2xl font-bold leading-11.25 ">
                  {item?.provider?.name || "Kingdom Thinkers Academy"}
                </p>
                <p className="bg-[#F2EDFF] py-1.5 px-2 rounded-[40px] text-[#260870] w-fit">
                  Premium Program
                </p>
              </div>
            </div>

            <h1 className="text-Primary font-[Public_Sans] text-[40px] font-bold leading-14 mb-5">
              {item?.title ||
                "Structured homeschool enrolment rooted in faith, wisdom, and learning."}
            </h1>

            <p className="text-xl leading-relaxed mb-8">
              Kingdom Thinkers Academy empowers children ages 5–18 to grow in
              faith, wisdom, and confidence through a world-class program
              grounded in biblical values, inquiry-based learning, and guided
              mentorship. Built on our unique Five-Theme Learning Framework,
              each 10-week cycle helps students connect learning with
              purpose—developing identity, wisdom, and real-world skills through
              projects, Scripture, and reflection.
            </p>

            {/* Mentor Section */}
            <Button>
              Explore Courses <span className="pl-1.5">→</span>
            </Button>
          </div>

          {/* Right Side: Video */}
          <div className="lg:w-120 w-full relative group">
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
  );
}
