import Image from "next/image";
import React from "react";

export const ReviewCard = ({ content }) => {
    
  return (
    <div
      className="flex flex-wrap mt-2 w-full justify-center gap-3 "
    >
    {
     content.map((items,i)=>(
      <div key={i} className="flex w-full md:w-[45%] min-h-48  flex-col  p-5 rounded-2xl bg-[#F8F8F8] ">
        <div className="flex gap-2">
          <Image
            src={"https://images.unsplash.com/photo-1751104495904-174866993796?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" || null}
            width={100}
            height={100}
            alt="profile"
            className="object-cover bg-cover aspect-auto w-10 h-10 rounded-3xl"
          />
          <div className="flex flex-col items-center">
            <span>{items?.name}</span>
            <span>⭐⭐⭐⭐⭐</span>
          </div>
        </div>
        <span className="text-base font-medium">
          {items?.des}
        </span>
      </div>

     ))
    }
    </div>
  );
};
