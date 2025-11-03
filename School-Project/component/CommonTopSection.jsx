"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";

const CommonTopSection = ({ imageData = [], contentData = [] }) => {
  const sectionRef = useRef(null);
  const missionRef = useRef(null);
  const visionRef = useRef(null);

  const [inView, setInView] = useState({
    top: false,
    mission: false,
    vision: false,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.dataset.id;
          if (entry.isIntersecting) {
            setInView((prev) => ({ ...prev, [id]: true }));
          }
        });
      },
      { threshold: 0.2 }
    );

    const refs = [sectionRef];
    if (imageData.length > 1 && contentData.length > 1) {
      refs.push(missionRef, visionRef);
    }

    refs.forEach((ref, idx) => {
      if (ref.current) {
        const id = ["top", "mission", "vision"][idx];
        ref.current.dataset.id = id;
        observer.observe(ref.current);
      }
    });

    return () => observer.disconnect();
  }, [imageData, contentData]);

  return (
    <div className="about_top_main_section  px-5 py-4 md:px-20 md:py-12 flex flex-col items-center justify-center">
      {/* Top Section */}
      <div
        ref={sectionRef}
        className={`about_top_section w-full  transform transition-all duration-700 ease-out ${
          inView.top
            ? "scale-100 translate-y-0 opacity-100"
            : "scale-150 translate-y-[200px] opacity-0"
        }`}
      >
        <div className="w-full h-[30vw] relative overflow-hidden">
          {imageData[0] && (
            <Image
              src={imageData[0]}
              alt="About banner"
              fill
              className="object-cover transition-all duration-500"
              priority
            />
          )}
        </div>

        <div className="mt-6 text-left transition-all duration-500">
          <h2 className="text-[24px] tracking-[1px] font-semibold text-[#22356A]">
            {contentData[0]?.title}
          </h2>
          <p className="mt-4 text-[#3250AB] text-sm leading-relaxed">
            {contentData[0]?.para}
          </p>
        </div>
      </div>

      {/* Mission & Vision Section */}
      {imageData.length > 1 && contentData.length > 1 && (
        <div
          ref={missionRef}
          className="about_second_div w-full mx-auto mt-16 flex flex-col gap-y-8"
        >
          {/* Mission Section */}
          <div className="about_second_top_div  w-full flex flex-col lg:flex-row justify-center items-center gap-8">
            <div
              className={`relative w-full lg:w-[110vw] h-[50vw] lg:h-[19.4vw] overflow-hidden transition-opacity duration-700 ${
                inView.mission ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={imageData[1]}
                alt="Our mission"
                fill
                className="object-cover w-full"
                priority
              />
            </div>

            <div
              className={`about_second_top_para text-left transform transition-all duration-700 delay-200 ease-out ${
                inView.mission
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
            >
              <h2 className="text-[24px] tracking-[1px] font-semibold text-[#22356A]">
                {contentData[1]?.title}
              </h2>
              <p className="mt-4 text-[#3250AB] text-sm leading-relaxed">
                {contentData[1]?.para}
              </p>
            </div>
          </div>

          {/* Vision Section */}
          <div
            ref={visionRef}
            className={`about_second_second_div   transition-all duration-700 delay-300 ease-out transform ${
              inView.vision
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <h2 className="text-[24px] tracking-[1px] font-semibold text-[#22356A]">
              {contentData[2]?.title}
            </h2>
            <p className="mt-4 text-[#3250AB] text-sm leading-relaxed">
              {contentData[2]?.para}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommonTopSection;
