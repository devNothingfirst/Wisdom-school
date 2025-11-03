"use client";

import Image from "next/image";
import bgImage from "../../public/images/landThirdBg.webp";  
import { ReviewCard } from "@/utils/ReviewCard";

const ThirdSection = () => {

  const ReviewContent = [{
    name:"Vinayagamurthy Palani",
    des:"Our child has thrived at WISDOM MATRIC SCHOOL! The caring teachers and engaging curriculum have truly made a difference in their confidence and love for learning."
  },
  {
    name:"Nidhya Murugan",
    des:"We’ve watched our child grow academically and personally at WISDOM MATRIC SCHOOL. The engaging curriculum and supportive environment have built their confidence and curiosity for learning."
  },
   {
    name:"Ravikeeran",
    des:"Since enrolling at WISDOM MATRIC SCHOOL, our child’s enthusiasm for learning has soared. The personalized attention and well-rounded curriculum have helped them thrive academically and socially."
  },
   {
    name:"Avinash",
    des:"Our child has truly thrived at WISDOM MATRIC SCHOOL. The dedicated teachers and hands-on learning have helped them become more confident, independent, and passionate about their education."
  },
   {
    name:"Mahesh M",
    des:"We’re so grateful to the wonderful staff at WISDOM MATRIC SCHOOL. Our child has blossomed, thanks to the school’s nurturing approach and a curriculum that encourages both creativity and critical thinking."
  },
  {
    name:"Palanivel",
    des:"Choosing WISDOM MATRIC SCHOOL has been the best decision for our child’s education. The dedicated teachers and engaging lessons have ignited a true love for learning that continues to grow."
  },
]
  return (
    <div className="flex flex-col py-8 group min-h-[750px] w-full relative overflow-hidden px-5 md:px-20 ">
      <Image
        alt="bg"
        src={bgImage}
        className="absolute top-0 t left-0 w-full object-cover h-full aspect-auto z-[-1]"
      />
      <div className=" h-full w-full  gap-5 justify-center flex  flex-col
       md:absolute md:bottom-0 md:left-0 md:right-0 md:bg-opacity-70 md:translate-y-full md:transition-transform 
       md:duration-100 md:group-hover:-translate-y-[0%] ">

      <h2 className="font-normal text-2xl md:px-20 text-[#FCFCFC] flex">
        FEEDBACK FROM OUR SCHOOL AND FAMILY
      </h2>

      <ReviewCard content={ReviewContent}/>

       </div>
    </div>
  );
};

export default ThirdSection;
