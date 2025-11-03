"use client";

import ContactFirst from "../../component/contact/ContactFirst.jsx";
import Location  from '@/component/contact/Location.js'

const ContectUs = () => {
  return (
    <div className="flex flex-col">
      <ContactFirst />
      <Location/>
    </div>
  );
};

export default ContectUs;
