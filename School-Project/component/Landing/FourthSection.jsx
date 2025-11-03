"use client";
import { UseData } from "@/utils/context";
import EventCard from "@/utils/EventCard";
import React from "react";

const FourthSection = () => {

   const  {finalData} = UseData()

  
  return (
    <div className="flex w-full relative overflow-hidden  p-5 md:px-20 min-h-[750px] flex-col   ">
      <h2 className="text-wrap font-medium py-2 text-2xl text-[#22356A]">
        OUR SCHOOL EVENTS
      </h2>
      <EventCard CardData={finalData}   />
    </div>
  );
};

export default FourthSection;
