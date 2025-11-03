"use client"

import Image from "next/image"
import bgImage from "../../public/images/landSecondBg.webp"
import { useEffect, useRef, useState } from "react";

const SecondSection = () => {
 
    const imageRef = useRef(null);
  const [shrink, setShrink] = useState(false);
  const [showContent, setShowContent] = useState(false);

 useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShrink(true);
            // setTimeout(() => {
            setShowContent(true);
          // }, 1000);
          observer.disconnect(); 
        }
      },
      { threshold: 0.5 }
    );

      observer.observe(imageRef.current);

    // Cleanup safely
    return () => {
      if (observer && observer.disconnect) {
        observer.disconnect();
      }
    };

  }, []);


  return (
    <div className=" flex flex-col min-h-[750px] justify-center gap-2 py-[min(6.5dvw,2%)] w-full relative ">
       <div
        ref={imageRef}
        className={`transition-all duration-700 ease-in-out w-full relative overflow-hidden 
          ${shrink ? 'w-[80%]  h-[400px]  md:h-[200px] md:py-2 md:px-20 px-5' : 'w-full  h-screen '}`}
      >
        <Image
          src={bgImage}
          alt="Cover"
          className="w-full h-full object-cover aspect-auto "
        />
          <div
          className={` absolute  inset-0   flex flex-col h-full items-center justify-center gap-2 transition-opacity duration-700 md:flex-row md:px-20 px-5   ${
            showContent ? 'opacity-100' : 'opacity-0'
          }`} 
        >
          <div className=" flex flex-col items-center  justify-center  min-h-[100px]  bg-[#FCFCFC] px-3 py-1 w-[80%] md:w-[30%]  rounded">
           <h1 className="text-2xl font-bold text-[#22356A] ">1.2K</h1>
           <span className=" text-center font-bold text-base text-[#22356A]">CURRENT ENROLLMENTS</span>
          </div>
         <div className=" flex flex-col items-center justify-center min-h-[100px]   bg-[#FCFCFC] px-3 py-1 w-[80%] md:w-[30%] rounded">
           <h1  className="text-2xl font-bold text-[#22356A] ">98%</h1>
           <span className="text-center font-bold text-base text-[#22356A] ">QUALIFIED STAFF</span>
          </div>
           <div className=" flex flex-col items-center justify-center min-h-[100px]  bg-[#FCFCFC] px-3 py-1 w-[80%] md:w-[30%]  rounded">
           <h1  className="text-2xl font-bold text-[#22356A]">25+</h1>
           <span className="text-center font-bold text-base text-[#22356A]">YEARS OF BUILDING TRUST & EXCELLENCE</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col px-8 md:px-20 leading-7 gap-2">
       <h2 className="text-2xl font-medium text-[#22356A] leading-15">WELCOME TO OUR SCHOOL</h2>
       <span className="text-base text-wrap font-medium text-[#3250AB] leading-8">At WISDOM MATRIC SCHOOL, we are more than just an educational institution – we are a community dedicated to inspiring young minds and <br/>
       fostering a love for learning. With a rich tradition of academic excellence and a forward-thinking approach, we provide a nurturing<br/>
        environment where every child is encouraged to explore their potential and achieve success</span>
        <span className="text-base text-wrap font-medium text-[#3250AB] leading-8">
          Our experienced faculty is committed to guiding students on a journey of intellectual, emotional, and social development. We believe<br/>
           in the power of education to shape future leaders and responsible citizens, and we equip our students with the skills and values<br/>
            they need to thrive in a rapidly changing world
        </span>
      </div>
    </div>
  )
}

export default SecondSection