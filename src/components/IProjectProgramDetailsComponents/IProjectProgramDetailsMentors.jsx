import React, { useRef, useState } from "react";
import Container from "../Common/Container";

const mentors = [
  {
    id: 1,
    name: "Mrs. Alicia Brown",
    subject: "Faith & Literature",
    quote:
      "I love watching students discover how God's truth illuminates every story.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
  },
  {
    id: 2,
    name: "Mr. David Mitchell",
    subject: "Science & Creation",
    quote:
      "Science becomes worship when we see it as exploring God's handiwork.",
    image:
      "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=400&h=400&fit=crop&crop=face",
  },
  {
    id: 3,
    name: "Mrs. Sarah Johnson",
    subject: "History & Worldview",
    quote: "History teaches us that God is faithful through every generation.",
    image:
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop&crop=face",
  },
  {
    id: 4,
    name: "Dr. Mark Roberts",
    subject: "Mathematics & Logic",
    quote: "Math reveals the order and beauty of God's design in creation.",
    image:
      "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&h=400&fit=crop&crop=face",
  },
];
export default function IProjectProgramDetailsMentors() {
  const [current, setCurrent] = useState(0);
  const startX = useRef(null);
  const total = mentors.length;

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  const onTouchStart = (e) => (startX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    const diff = startX.current - e.changedTouches[0].clientX;
    if (diff > 50) next();
    if (diff < -50) prev();
  };

  return (
    <div className="w-full bg-white py-14">
      <Container>
        <div className="">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-semibold text-gray-800 mb-4">
              Our Mentors
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
              Each teacher at Kingdom Thinkers Academy is chosen for their
              excellence, integrity, and biblical worldview. They guide students
              with care, helping them develop both skill and character.
            </p>
          </div>

          {/* Slider */}
          <div className="relative">
            {/* Track */}
            <div
              className="overflow-hidden"
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              <div
                className="grid grid-cols-4 h-full transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${current * 25}%)` }}
              >
                {mentors?.map((mentor) => (
                  <div
                    key={mentor?.id}
                    className="min-w-full sm:min-w-[50%] lg:min-w-[25%] h-full px-3 box-border"
                  >
                    <div className="bg-white rounded-2xl overflow-hidden h-full shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                      <div className="w-full h-56 overflow-hidden">
                        <img
                          src={mentor?.image}
                          alt={mentor?.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4 h-full">
                        <h3 className="text-lg font-bold text-gray-800">
                          {mentor?.name}
                        </h3>
                        <p className="text-sm text-Text font-medium mt-0.5 mb-3">
                          {mentor?.subject}
                        </p>
                        <blockquote className="text-base text-gray-500 italic leading-relaxed">
                          &ldquo;{mentor?.quote}&rdquo;
                        </blockquote>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Prev Button */}
            <button
              onClick={prev}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 bg-white border border-gray-200 rounded-full w-10 h-10 text-xl flex items-center justify-center shadow hover:bg-teal-500 hover:text-white hover:border-teal-500 transition-colors duration-200 z-10"
            >
              ‹
            </button>

            {/* Next Button */}
            <button
              onClick={next}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 bg-white border border-gray-200 rounded-full w-10 h-10 text-xl flex items-center justify-center shadow hover:bg-teal-500 hover:text-white hover:border-teal-500 transition-colors duration-200 z-10"
            >
              ›
            </button>
          </div>

          {/* Dots
            <div className="flex justify-center gap-2 mt-8">
              {mentors.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === current ? "bg-teal-500 w-6" : "bg-gray-300 w-2.5"
                  }`}
                />
              ))}
            </div> */}
        </div>
      </Container>
    </div>
  );
}
