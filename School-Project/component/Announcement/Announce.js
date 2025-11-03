"use client"
import Urls from "@/utils/api";
import axios from "axios";
import { useEffect, useState } from "react";

 function Announcement() {

  const [text,setText] = useState(" 📢 WELCOME TO WISDOM MATRIC SCHOOL 📢")
  
  useEffect(() => {
    try {
      axios.get(Urls.GETANNOUNCEMENTS).then((res) => {
        if (res.status === 200) {
          setText((prev) => [...prev, res?.data.map((item) => item?.message).join(" 📢 ").toUpperCase()]);
        }
      }).catch((err) => { 
        
      })
    } catch (error) {
    }
  }, []);

  return (
    <div className="w-full  text-blue-700 overflow-hidden">
  <div className ="whitespace-nowrap py-2 animate-[marquee_15s_linear_infinite]" 
    >
    {text}
  </div>
</div>
  );
}

export default Announcement;
