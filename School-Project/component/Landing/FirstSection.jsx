"use client";
import Image from "next/image";
import bgImage from "../../public/images/firstSectionBg.webp";
import anime1 from "../../public/images/animation/1.webp";
import anime2 from "../../public/images/animation/2.webp";
import anime3 from "../../public/images/animation/3.webp";
import anime4 from "../../public/images/animation/4.webp";
import anime5 from "../../public/images/animation/5.webp";
import anime6 from "../../public/images/animation/6.webp";
import anime7 from "../../public/images/animation/7.webp";
import redirectToWhatsApp from "@/utils/EnquiryFunction";

import { useRouter } from "next/navigation";



const FirstSection = () => {
   const router = useRouter();
    const goToAbout = () => {
    router.push("/about"); // navigate to /about
  };
  return (
    <div className=" w-full relative overflow-hidden md:min-h-[700px]  min-h-[1400px] flex-col">
      <Image
        src={bgImage}
        alt="background"
        className="absolute top-0 left-0 w-full object-cover md:min-h-[700px] h-full aspect-auto bg-no-repeat bg-cover"
      />
      <div className="  flex flex-wrap h-full gap-2 items-center w-full px-5 md:px-20 md:gap-0  absolute bottom-0  transition-all duration-700 translate-y-full animate-slide-up ">
        <div className="flex max-h-[700px] flex-col justify-center  w-full  md:w-1/2 gap-5  ">
          <h2 className="text-[#22356A] font-bold text-3xl leading-13 ">
            EMPOWERING
            <br /> TOMORROW’S LEADERS,
            <br /> TODAY
          </h2>
          <span className="text-[#3250AB] text-wrap w-[90%] font-medium text-lg leading-8 capitalize">
            Discover a world of opportunities at WISDOM MATRIC SCHOOL ,<br/>
            where innovation meets tradition.Our commitment to academic excellence,
            holistic development, and individual growth prepares students for a bright
            future.
          </span>
          <div className="flex gap-5 items-center w-full">
            <button onClick={()=>{
              goToAbout()
             }} className="flex text-base items-center justify-center cursor-pointer px-5 py-2 bg-[#FCFCFC] rounded-lg text-[#3250AB] font-bold">
              About us
            </button>
            <button onClick={()=>{redirectToWhatsApp()}} className="flex items-center justify-center cursor-pointer text-base bg-[#3250AB] rounded-lg px-5 py-2 text-white font-bold ">
              Enquire Now
            </button>
          </div>
        </div>

        <div className="max-h-[700px] flex w-full md:w-1/2">
          <div className="w-1/3 overflow-hidden">
            <div className="flex flex-col slot-left-right">
              <Image
                src={
                  anime1
                }
                width={100}
                height={100}
                className="w-full h-[200px] object-cover"
                alt="img"
              />
              <Image
                src={anime2}
                className="w-full h-[200px] object-cover"
                alt="img"
                  width={100}
                height={100}
              />
              <Image
                src={
                  anime3
                }
                width={100}
                height={100}
                className="w-full h-[200px] object-cover"
                alt="img"
              />
              <Image
                src={
                  anime4
                }
                width={100}
                height={100}
                className="w-full h-[200px] object-cover"
                alt="img"
              />
              <Image
                src={anime5}
                className="w-full h-[200px] object-cover"
                alt="img"
                  width={100}
                height={100}
              />
              <Image
                src={
                 anime6
                }
                width={100}
                height={100}
                className="w-full h-[200px] object-cover"
                alt="img"
              />
              <Image
                src={
                 anime7
                }
                width={100}
                height={100}
                className="w-full h-[200px] object-cover"
                alt="img"
              />
              <Image
                src={anime6}
                className="w-full h-[200px] object-cover"
                alt="img"
                width={100}
                height={100}
              />
              <Image
                src={
                 anime5
                }
                width={100}
                height={100}
                className="w-full h-[200px] object-cover"
                alt="img"
              />
            </div>
          </div>

          <div className="w-1/3 overflow-hidden">
            <div className="flex flex-col slot-center">
              <Image
                src={
                  anime7
                }
                width={300}
                height={300}
                className="w-full h-[200px] object-cover"
                alt="img"
              />

              <Image
                src={anime6}
                className="w-full h-[200px] object-cover"
                alt="img"
              />
              <Image
                src={
                 anime5
                }
                width={100}
                height={100}
                className="w-full h-[200px] object-cover"
                alt="img"
              />
              <Image
                src={
                  anime5
                }
                width={100}
                height={100}
                className="w-full h-[200px] object-cover"
                alt="img"
              />
              <Image
                src={anime4}
                className="w-full h-[200px] object-cover"
                alt="img"
              />
              <Image
                src={
                  anime3
                }
                width={100}
                height={100}
                className="w-full h-[200px] object-cover"
                alt="img"
              />
              <Image
                src={
                 anime2
                }
                width={100}
                height={100}
                className="w-full h-[200px] object-cover"
                alt="img"
              />
              <Image
                src={anime1}
                className="w-full h-[200px] object-cover"
                alt="img"
              />
              <Image
                src={
                 anime4
                }
                width={100}
                height={100}
                className="w-full h-[200px] object-cover"
                alt="img"
              />
            </div>
          </div>

          <div className="w-1/3 overflow-hidden">
            <div className="flex flex-col slot-left-right">
              <Image
                src={
                 anime1
                }
                width={100}
                height={100}
                className="w-full h-[200px] object-cover"
                alt="img"
              />

              <Image
                src={anime2}
                className="w-full h-[200px] object-cover"
                alt="img"
              />
              <Image
                src={
                  anime3
                }
                width={100}
                height={100}
                className="w-full h-[200px] object-cover"
                alt="img"
              />
              <Image
                src={
                 anime4
                }
                width={100}
                height={100}
                className="w-full h-[200px] object-cover"
                alt="img"
              />
              <Image
                src={anime5}
                className="w-full h-[200px] object-cover"
                alt="img"
              />
              <Image
                src={
                  anime6
                }
                width={100}
                height={100}
                className="w-full h-[200px] object-cover"
                alt="img"
              />
              <Image
                src={
                  anime7
                }
                width={100}
                height={100}
                className="w-full h-[200px] object-cover"
                alt="img"
              />
              <Image
                src={anime6}
                className="w-full h-[200px] object-cover"
                alt="img"
              />
              <Image
                src={
                 anime3
                }
                width={100}
                height={100}
                className="w-full h-[200px] object-cover"
                alt="img"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FirstSection;
