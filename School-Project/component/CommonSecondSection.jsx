"use client";
import React, { useEffect, useRef, useState } from "react";
import bgImage from "../public/images/landSecondBg.webp";

const CommonSecondSection = ({ innerDiv }) => {
  const sectionRef = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <div
      className="w-full bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage.src})` }}
    >
      <div
        ref={sectionRef}
        className={`flex flex-col items-center justify-start py-4 px-5 md:py-12 md:px-20  mx-auto transition-all duration-700 ${
          isInView ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
        }`}
      >
        <div className="w-full flex items-start">
          <h2 className="text-white text-[24px] tracking-[1px] font-semibold mb-8 text-center md:text-left">
            WHY CHOOSE US?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full place-items-center">
          {innerDiv.map((data, index) => (
            <div
              key={index}
              className={`bg-[#F8F8F8] w-[100%] h-[212px] p-6 rounded-[20px] shadow-sm transform transition-all duration-700 ease-out ${
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-14"
              }`}
              style={{ transitionDelay: `${index * 0.2}s` }}
            >
              <h2 className="text-[#22356A] font-bold text-lg uppercase">
                {data.head}
              </h2>
              <p className="text-[#3250AB] text-sm mt-4">{data.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CommonSecondSection;
