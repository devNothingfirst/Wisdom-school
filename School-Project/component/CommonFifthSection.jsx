"use client";
import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";

const CommonFifthSection = ({
  imgSrc = [],
  topContent = [],
  bottomContent = [],
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [textVisible, setTextVisible] = useState(false);
  const textRef = useRef(null);

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Scroll animation for mobile text section
  useEffect(() => {
    if (!isMobile) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setTextVisible(true);
      },
      { threshold: 0.2 }
    );

    if (textRef.current) observer.observe(textRef.current);
    return () => {
      if (textRef.current) observer.unobserve(textRef.current);
    };
  }, [isMobile]);

  return (
    <div
      onMouseEnter={() => !isMobile && setIsHovered(true)}
      onMouseLeave={() => !isMobile && setIsHovered(false)}
      className="w-screen overflow-hidden bg-white transition-all duration-700"
    >
      {/* ✅ MOBILE VIEW */}
      {isMobile ? (
        <div className="flex flex-col w-full">
          <div className="w-full h-full">
            <Image
              src={imgSrc}
              alt="Community"
              className="w-full h-full object-cover"
              width={1280}
              height={356}
              priority
            />
          </div>
          <div
            ref={textRef}
            className={`bg-white text-left flex flex-col justify-center px-5 pt-4 transition-all duration-700 ease-in-out ${
              textVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            {topContent.map((items, idx) => (
              <div key={idx} className="mb-8">
                <h2 className="text-[20px] font-semibold text-[#22356A] mb-3">
                  {items.head}
                </h2>
                <p className="text-[16px] text-[#3250AB] leading-[28px]">
                  {items.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // ✅ DESKTOP VIEW
        <div
          className={`flex flex-row items-center justify-start w-full h-full relative transition-all duration-700 ease-in-out ${
            isHovered ? "-translate-y-2 px-20" : "translate-y-0"
          }`}
          style={{ willChange: "transform" }}
        >
          {/* IMAGE SECTION */}
          <div
            className={`flex-shrink-0 overflow-hidden transition-all duration-700 ease-in-out ${
              isHovered ? "p-4" : ""
            }`}
            style={{
              width: isHovered ? "588px" : "100vw",
              height: "356px",
              willChange: "transform, width, padding",
            }}
          >
            <div
              className={`w-full h-full transform transition-transform duration-700 ease-in-out ${
                isHovered ? "scale-105" : "scale-100"
              }`}
            >
              <Image
                src={imgSrc}
                alt="Community"
                className="w-full h-full object-cover"
                width={1280}
                height={356}
                priority
              />
            </div>
          </div>

          {/* TEXT SECTION */}
          <div
            className={`h-[356px] bg-white text-left flex flex-col justify-center overflow-hidden transition-all duration-700 ease-in-out ${
              isHovered
                ? "px-12 py-10 opacity-100 w-full"
                : "px-0 py-0 opacity-0 w-0"
            }`}
            style={{ willChange: "opacity, padding, width" }}
          >
            {topContent.map((items, idx) => (
              <div key={idx} className="mb-8">
                <h2 className="text-[20px] font-semibold text-[#22356A] mb-3">
                  {items.head}
                </h2>
                <p className="text-[16px] text-[#3250AB] leading-[28px]">
                  {items.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ✅ BOTTOM SECTION */}
      {bottomContent &&
        bottomContent.map((item, idx) => (
          <div
            key={idx}
            className={`aboutlastsection_main_div bg-white md:py-12 md:px-20 px-5 transition-all duration-700 ease-in-out ${
              isHovered && !isMobile ? "-translate-y-5" : "translate-y-0 "
            }`}
            style={{ willChange: "transform" }}
          >
            <h2 className="text-[22px] font-bold text-[#22356A] mb-4">
              {item.head}
            </h2>
            <p className="text-[16px] text-[#3250AB] leading-[28px]">
              {item.content}
            </p>
          </div>
        ))}
    </div>
  );
};

export default CommonFifthSection;
