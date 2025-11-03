"use client";

import Image from "next/image";
import React, { useState, useEffect, useRef } from "react";

const CommonThirdSection = ({ imageSrc, contentData }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const textRef = useRef(null);

  // Detect screen size
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Scroll animation for mobile
  useEffect(() => {
    if (!isMobile) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (textRef.current) observer.observe(textRef.current);
    return () => {
      if (textRef.current) observer.unobserve(textRef.current);
    };
  }, [isMobile]);

  return (
    <div className="relative flex flex-col items-center w-full px-5 pt-4 md:pt-12 md:px-20 ">
      {isMobile ? (
        <div className="w-full mx-auto">
          {/* Text Block - Appears first */}
          <div
            ref={textRef}
            className={`transition-all duration-700 ease-out ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-12 opacity-0"
            }`}
          >
            <h2 className="text-2xl font-semibold text-[#22356A] mb-4">
              {contentData[0]?.head}
            </h2>
            <p className="text-[#3250AB] text-base leading-[28px]">
              {contentData[0]?.content}
            </p>
          </div>

          {/* Image Block - Appears after text */}
          {imageSrc && (
            <div className="mt-4 h-[250px]  px-1 overflow-hidden">
              <Image
                src={imageSrc}
                alt="Achievement"
                className="w-full h-full object-cover"
                priority
              />
            </div>
          )}
        </div>
      ) : (
        // Desktop layout
        <div
          className="w-full relative overflow-hidden group h-[50vw]"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Text Block */}
          <div
            className={`absolute top-0 left-0 right-0 transition-all duration-700 ease-out z-20 ${
              isHovered
                ? "translate-y-0 opacity-100"
                : "translate-y-full opacity-0"
            }`}
          >
            <h2 className="text-2xl font-semibold text-[#22356A] mb-4">
              {contentData[0]?.head}
            </h2>
            <p className="text-[#3250AB] text-base leading-[28px]">
              {contentData[0]?.content}
            </p>
          </div>

          {/* Image Block */}
          {imageSrc && (
            <div
              className={`absolute bottom-0 left-0 right-0 overflow-hidden transition-all duration-700 ease-in-out z-10 ${
                isHovered ? "h-[40vw]" : "h-[20vw]"
              }`}
            >
              <Image
                src={imageSrc}
                alt="Achievement"
                className="w-full h-full object-cover"
                // width={1280}
                height={500}
                priority
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CommonThirdSection;
