"use client";
import CommonTopSection from "@/component/CommonTopSection";
import secondImg from "../../public/images/events/1.webp";
import EventCard from "@/utils/EventCard";
import { UseData } from "@/utils/context";


const Page = () => {

   const  {finalData} = UseData()

  

  const topSection = [
    {
      title: "ABOUT OUR SCHOOL",
      para: `WISDOM MATRIC SCHOOL is a vibrant and dynamic educational institution that
            fosters a love for learning and personal growth. We are committed to
            providing a nurturing environment where students thrive
            academically, socially, and emotionally. Our dedicated team of
            educators strives to ignite curiosity, cultivate creativity, and
            instill strong values that prepare our students for success in an
            ever-evolving world.`,
    },
  ];

  return (
    <div>
      <CommonTopSection imageData={[secondImg]} contentData={topSection} />

      <section className="flex w-full relative  p-8 md:px-20  min-h-[750px] flex-col   ">
        <h2 className="text-wrap font-small py-2 text-2xl text-[#22356A]">
          OUR SCHOOL EVENTS
        </h2>
        <EventCard CardData={finalData}  />
      </section>

    </div>
  );
};

export default Page;
