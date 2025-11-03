"use client"
import Urls from "@/utils/api";
import axios from "axios";
import Image from "next/image";
import { useRouter } from "next/navigation";
import image1 from "../../public/images/gallery-1.webp"
import image2 from "../../public/images/gallery-2.webp"
import image3 from "../../public/images/gallery-3.webp"
import image4 from "../../public/images/gallery-4.webp"
import image5 from "../../public/images/gallery-5.webp"
import image6 from "../../public/images/gallery-6.webp"
import image7 from "../../public/images/gallery-7.webp"

import { useEffect, useState } from "react";

const SixthSection = () => {

   const router = useRouter();




  const handleClick = () => {
    router.push('/gallery'); 
  };

  return (
  <div className="py-8 justify-center flex flex-col px-5 md:px-20 w-full gap-3 ">
     <h2 className="text-wrap font-medium leading-7 py-2 text-2xl text-[#22356A]">
        GALLERY
        </h2>
  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[150px] "> 

    <Image src={image1} alt="gallery_img"  className="w-full h-full object-cover bg-cover rounded-xl row-span-1" />
    <Image src={image2} alt="gallery_img"   className="w-full h-full object-cover bg-cover  rounded-xl row-span-1" />
    <Image src={image4} alt="gallery_img"  className="w-full h-full object-cover  bg-cover rounded-xl row-span-1" />

    <Image src={image3} alt="gallery_img"  className="w-full h-full object-cover bg-cover  rounded-xl row-span-2" />
    <Image src={image4} alt="gallery_img"  className="w-full h-full object-cover bg-cover  rounded-xl row-span-2 col-span-1" />
    <Image src={image5} alt="gallery_img"  className="w-full h-full object-cover bg-cover  rounded-xl row-span-2" />

    <Image src={image6} alt="gallery_img"  className="w-full h-full object-cover bg-cover  rounded-xl row-span-1" />
    <Image src={image7} alt="gallery_img"  className="w-full h-full object-cover bg-cover  rounded-xl row-span-1" />

   <div  onClick={()=>{handleClick()}} className="w-full h-full rounded-xl text-wrap px-5 bg-blue-700 text-white flex items-center cursor-pointer justify-center hover:bg-blue-800 transition">
      <button className="text-lg font-medium" 
      >Explore Our Gallery</button>
    </div>
  </div>
</div>


  );
};

export default SixthSection;
