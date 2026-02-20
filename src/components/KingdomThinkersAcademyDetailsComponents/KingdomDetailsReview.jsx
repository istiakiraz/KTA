import React from "react";
import Container from "../Common/Container";
import { useState, useRef } from "react";
import { Heart } from "lucide-react";

const testimonials = [
  {
    id: 1,
    quote:
      "In the new era of technology we look in the future with certainty pride for our company and business. consider all the driver financial change gives you the block.",
    name: "Debbie Kubel-Sorger",
    role: "Chairman, Kreutz Airlines",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    quote:
      "In the new era of technology we look in the future with certainty pride for our company and business. consider all the driver financial change gives you the block.",
    name: "Amanda Seyfried",
    role: "Sales & Marketing, Alien Ltd.",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    quote:
      "In the new era of technology we look in the future with certainty pride for our company and business. consider all the driver financial change gives you the block.",
    name: "Debbie Kubel-Sorger",
    role: "Chairman, Kreutz Airlines",
    avatar: "https://randomuser.me/api/portraits/men/65.jpg",
  },
  {
    id: 4,
    quote:
      "In the new era of technology we look in the future with certainty pride for our company and business. consider all the driver financial change gives you the block.",
    name: "James Thornton",
    role: "CEO, BrightPath Solutions",
    avatar: "https://randomuser.me/api/portraits/men/11.jpg",
  },
  {
    id: 5,
    quote:
      "In the new era of technology we look in the future with certainty pride for our company and business. consider all the driver financial change gives you the block.",
    name: "Sofia Mendes",
    role: "Director, Nova Learning",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
  },
];

const floatingAvatars = [
  {
    src: "https://randomuser.me/api/portraits/men/22.jpg",
    style: "top-0 left-16 w-16 h-16",
  },
  {
    src: "https://randomuser.me/api/portraits/men/55.jpg",
    style: "-top-20 right-1/3 w-20 h-12 rounded-4xl",
  },
  {
    src: "https://randomuser.me/api/portraits/women/30.jpg",
    style: "top-16 right-4 w-12 h-12",
  },
];

export default function KingdomDetailsReview() {
  const [current, setCurrent] = useState(0);
  const startX = useRef(null);
  const visibleCount = 3;
  const maxIndex = testimonials.length - visibleCount;

  const prev = () => setCurrent((c) => Math.max(c - 1, 0));
  const next = () => setCurrent((c) => Math.min(c + 1, maxIndex));

  const onTouchStart = (e) => (startX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    const diff = startX.current - e.changedTouches[0].clientX;
    if (diff > 50) next();
    if (diff < -50) prev();
  };
  return (
    <div className="w-full bg-white pb-14 pt-30">
      <Container>
        <div className="">
          {/* Floating Avatars + Heading */}
          <div className="relative text-center mb-14">
            {/* Floating avatars */}
            {floatingAvatars.map((av, i) => (
              <img
                key={i}
                src={av.src}
                alt=""
                className={`absolute ${av?.style} rounded-2xl object-cover shadow-md hidden md:block`}
              />
            ))}

            {/* Heart icon */}
            <span className="absolute left-1/3 -top-16 text-gray-300 text-2xl hidden md:block">
              <Heart className="size-8 -rotate-45"/>
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              500+ Satisfied Parents
            </h2>
            <p className="text-gray-400 text-sm max-w-lg mx-auto">
              We consider all the drivers of change gives you the blocks & you
              need professional website.
            </p>
          </div>

          {/* Slider */}
          <div
            className="overflow-hidden"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${current * (100 / visibleCount)}%)`,
              }}
            >
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="min-w-full md:min-w-[33.333%] px-3 box-border"
                >
                  <div className="border border-gray-100 rounded-2xl p-6 shadow-sm h-full flex flex-col justify-between">
                    <p className="text-gray-600 text-sm leading-relaxed mb-6">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-3">
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className="w-11 h-11 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-sm font-bold text-gray-800">
                          {t.name}
                        </p>
                        <p className="text-xs text-gray-400">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Dots + Arrows */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              disabled={current === 0}
              className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 text-lg hover:bg-gray-100 disabled:opacity-30 transition"
            >
              ‹
            </button>

            <div className="flex gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current ? "bg-gray-800 w-6" : "bg-gray-300 w-2"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              disabled={current === maxIndex}
              className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 text-lg hover:bg-gray-100 disabled:opacity-30 transition"
            >
              ›
            </button>
          </div>
        </div>
      </Container>
    </div>
  );
}
