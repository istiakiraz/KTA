import React, { useRef, useState } from "react";
import Container from "../Common/Container";
import video from "../../assets/videos/demoVideo.mp4";
import { Play } from "lucide-react";

const content = {
  title: "This Week's Driving Question:",
  text: "How does light help us see God's creation?",
  subTitle: "Watch: The Science of Light",
};

export default function VideoBlock() {
  const [isPlaying, setIsPlaying] = useState(false);
  const iframeRef = useRef(null);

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
                Block 4
              </span>

              <span
                className={`px-4 py-2 rounded-md font-medium bg-purple-100 text-purple-700`}
              >
                Video
              </span>
            </div>

            {/* Content */}
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                {content.title}
              </h2>
              <p className="text-gray-700 leading-relaxed">{content.text}</p>
            </div>
            

            {/* video  */}
            <div className="px-6 pb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                {content.subTitle}
              </h2>

              <div className="w-full aspect-5/2 relative group">
                <div className="rounded-3xl overflow-hidden relative h-full">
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
                    <source src={video} type="video/mp4" />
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
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
