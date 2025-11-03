"use client";
import Image from "next/image";
import React, { useEffect } from "react";

import facebook from "../../public/images/facebook.svg";
import whatsapp from "../../public/images/whatsapp.svg";
import insta from "../../public/images/instagram.svg";
import bg from "../../public/images/school-infra.webp";

const ContactFirst = () => {
  useEffect(() => {
    document
      .getElementById("enquiryForm")
      .addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phoneNumber").value.trim();
        const message = document.getElementById("message").value.trim();
        const email = document.getElementById("email").value.trim();
        const query = document.getElementById("query").value.trim();

        if (name && phone && email && query && message) {
          const whatsappMessage = `Hello, my name is ${name}. My phone number is ${phone}.My Email is ${email} QueryType:${query} ${message}`;
          const encodedMessage = encodeURIComponent(whatsappMessage);

          const whatsappNumber = "917010358772";
          const url = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedMessage}&t=${Date.now()}`;
          window.location.href = url;
        }
      });
  }, []);

  function clearForm() {
    document.getElementById("enquiryForm").reset();
  }

  return (
    <div className="flex min-h-[750px] flex-col w-full px-5 md:px-20 bg-[#F8F8F8] py-8">
      <div className="flex  flex-wrap justify-center rounded-2xl  overflow-hidden bg-[#FCFCFC]">
        <div className="flex flex-col justify-center w-full md:w-1/2 gap-2 ">
          <Image
            src={bg}
            alt="contact_bg"
            className="w-full bg-cover object-cover h-[20rem]"
          />
          <h2 className="font-medium text-lg text-[#22356A] px-5">
            CONTACT US
          </h2>
          <p className="font-medium text-base  text-[#3250AB] px-5">
         
            Panpozhi road,
            <br /> Kadayanallur,Tenkasi(DT),
            <br /> Tamilnadu-627751
          </p>
          <div className="flex p-5">
            <a
              href="mailto:wisdomschool0@gmail.com"
              className="text-[#FFFFFF] font-normal text-sm"
            >
              wisdomschool0@gmail.com
            </a>
            <a
              href="tel:+04633241789"
              className="text-[#FFFFFF] font-normal text-sm underline"
            >
              +04633 241789
            </a>
          </div>
        
        </div>
        <form
          className="flex w-full px-8 py-8 flex-col gap-5 md:w-1/2"
          id="enquiryForm"
        >
          <div className="flex flex-col justify-center">
            <label htmlFor="name" className="text-base font-light">
              NAME
            </label>
            <input
              type="text"
              required
              pattern="/^[A-Za-z\ ]{2,50}$/"
              className="bg-[#F8F8F8] p-2"
              id="name"
              placeholder="Kindly provide your name"
            ></input>
          </div>
          <div className="flex flex-col justify-center">
            <label htmlFor="phoneNumber" className="text-base font-light">
              PHONE NUMBER
            </label>
            <input
              type="text"
              required
              pattern="^[6-9]\d{9}$"
              className="bg-[#F8F8F8] p-2"
              id="phoneNumber"
              placeholder="Your PhoneNumber Please!"
            ></input>
          </div>{" "}
          <div className="flex flex-col justify-center">
            <label htmlFor="email" className="text-base font-light">
              EMAIL ID
            </label>
            <input
              type="email"
              required
              pattern="/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/"
              className="bg-[#F8F8F8] p-2"
              id="email"
              placeholder="Provide your email id for further contect"
            ></input>
          </div>{" "}
          <div className="flex flex-col justify-center">
            <label htmlFor="query" className="text-base font-light">
              TYPE OF QUERY
            </label>
            <input
              type="text"
              id="query"
              required
              placeholder="Type your query"
            ></input>
          </div>{" "}
          <div className="flex flex-col justify-center">
            <label htmlFor="message" className="text-base font-light">
              MESSAGE
            </label>
            <textarea
              type="text"
              required
              id="message"
              className="rounded-md h-30 whitespace-pre-wrap break-words resize-y bg-[#F8F8F8] p-2"
              placeholder="Please describe your query or feedback in detail. We will respond as soon as possible."
            ></textarea>
          </div>
          <div className="flex flex-col justify-end items-center gap-2 w-full md:flex-row">
            <button
              className="flex items-center justify-center rounded-2xl w-full p-2  md:w-1/3 md:order-2 bg-[#3250AB] text-[#FCFCFC]"
              type="submit"
            >
              Submit
            </button>
            <button
              className="flex items-center justify-center rounded-2xl p-2  w-full md:w-1/3 md:order-1 bg-[#4F5055] text-[#FCFCFC]"
              onClick={() => {
                clearForm();
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactFirst;
