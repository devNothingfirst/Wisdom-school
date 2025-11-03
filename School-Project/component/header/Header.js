"use client";

import Image from "next/image";
import Link from "next/link";
import { Navbar, MobileNav } from "../navbar/Navbar.jsx";
import burgerMenu from "../../public/images/navbar_burger.svg";
import logo from "../../public/images/school_logo.webp";
import { useState } from "react";
import redirectToWhatsApp from "@/utils/EnquiryFunction.js";

const Header = () => {
  const [open, setOpen] = useState(false);

  
  return (
    <>
      {/* Header Wrapper */}
      <header className="w-full flex items-center justify-between px-[2rem] h-[5rem]">
        {/* Logo */}
        <Link href="/" className="cursor-pointer">
          <Image
            src={logo}
            alt="logo"
            width={120}
            height={120}
            className=" w-18 h-18 rounded-xl "
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6">
          <Navbar />
          <button onClick={()=>{redirectToWhatsApp()}} className="bg-[#3250AB] text-white rounded-[12px] px-6 py-2 shadow-[0_4px_10px_rgba(0,0,0,0.3)] hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300">
            Enquiry Now
          </button>
        </div>

        {/* Burger icon - mobile only */}
        <div className="lg:hidden flex items-center">
          <button onClick={() => setOpen(true)}>
            <Image
              src={burgerMenu}
              alt="burger menu"
              width={32}
              height={32}
              className="cursor-pointer"
            />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <MobileNav open={open} setOpen={setOpen} />
    </>
  );
};

export default Header;
