'use client';

import React from "react";
import bgImage from "../../public/images/school-infra.webp";
import Image from "next/image";



const FifthSection = () => {




  return (
      <div className="group flex-wrap flex-col relative w-full h-auto min-h-[700px] px-5 md:px-20 py-2 overflow-hidden bg-white ">
      
        <h2 className="text-wrap w-full font-medium py-2 text-2xl text-[#22356A]transition-all duration-2000 ">
          OUR SCHOOL INFRASTRUCTURE
        </h2>
        
        <Image
          src={bgImage}
          alt="bg"
          className=" rounded-t-2xl md:rounded-t-none md:absolute md:top-0 md:left-0 md:h-full aspect-auto  w-full bg-cover bg-center md:transition-all  
          md:duration-700 md:group-hover:w-[40%]
          md:group-hover:mt-15 md:group-hover:h-[70%] md:group-hover:rounded-l-2xl md:group-hover:ml-20"
        />
        <div className="rounded-b-2xl md:rounded-b-none  p-5 h-auto md:absolute  md:right-5  md:top-5  md:w-0 md:h-screen  md:flex  md:transition-all md:duration-700 
          md:group-hover:rounded-r-2xl md:group-hover:bg-[#FCFCFC] shadow-lg md:group-hover:mt-15 md:group-hover:h-[70%] md:group-hover:p-5  md:group-hover:w-[56.5dvw]
         md:group-hover:right-0 md:group-hover:top-0 md:group-hover:mr-20 ">
          <div className="flex flex-col md:opacity-0 group-hover:opacity-100 transition-opacity duration-500 gap-5">
            <h2 className="text-2xl font-medium text-[#22356A] leading-8">Building Bright Futures <br/> In Modern Spaces</h2>
            <p className="text-lg text-[#3250AB] font-medium leading-8">Experience education in a modern setting with cutting-edge<br/> 
            technology, sports complexes, and serene study areas, all <br/>
            designed to support comprehensive learning and development.</p>
            <div className="  flex items-center  cursor-pointer " >
            <button className=" p-2 w-full md:w-[50%] text-[#FCFCFC] text-xl  font-medium bg-[#3250AB] rounded-2xl cursor-pointer"  >Explore Our Campus</button>
            </div>
          </div>
        </div>

        </div>
   
  );
};

export default FifthSection;
