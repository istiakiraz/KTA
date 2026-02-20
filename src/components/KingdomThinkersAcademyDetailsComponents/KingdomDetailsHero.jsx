import React from "react";
import Container from "../Common/Container";

export default function KingdomDetailsHero() {
  return (
    <div className="w-full bg-white">
      <Container>
        <section className="w-full px-4 py-8 md:py-12 lg:py-16">
          <div className="">
            <div className="relative h-100 md:h-125 rounded-3xl overflow-hidden">
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072"
                  alt="Earth from space"
                  className="w-full h-full object-cover"
                />
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/40"></div>
              </div>

              {/* Content */}
              <div className="relative h-full space-y-14 p-8 md:p-12">
                {/* Logo and Badge */}
                <div className="flex items-start gap-4">
                  <div className="flex items-center gap-3">
                    {/* Brand Name */}
                    <div className="text-white">
                      <div className="text-sm md:text-base lg:text-4xl font-semibold tracking-wider uppercase leading-tight">
                        Kingdom
                      </div>
                      <div className="text-sm md:text-base lg:text-4xl font-semibold tracking-wider uppercase leading-tight">
                        Thinkers
                      </div>
                      <div className="text-sm md:text-base lg:text-4xl font-semibold tracking-wider uppercase leading-tight">
                        Academy
                      </div>
                    </div>

                    {/* logo */}
                    <div className="w-12 h-12 md:w-14 md:h-14 lg:w-20 lg:h-20 bg-white rounded-full flex items-center justify-center">
                      <span className="text-2xl md:text-3xl lg:text-5xl font-bold text-black">
                        K
                      </span>
                    </div>
                  </div>
                </div>

                {/* Main Heading */}
                <div className="mt-auto">
                  <div className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full mb-4">
                    <span className="text-white text-xs md:text-sm font-medium">
                      Featured Program
                    </span>
                  </div>
                  <h1 className="text-4xl md:text-5xl font-bold text-white">
                    Big Picture Learning.
                  </h1>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}
