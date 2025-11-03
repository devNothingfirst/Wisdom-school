"use client";

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useCallback } from "react";
import { UseData } from "@/utils/context";

const navItems = [
  { name: "About Us", href: "/about" },
  { name: "Academic", href: "/academic" },
  { name: "Admission", href: "/admission" },
  { name: "Event", href: "/event" },
  { name: "Contact Us", href: "/contactus" },
  { name: "Gallery", href: "/gallery" },
];

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
 const {setId} = UseData();

  const handleNavClick = useCallback(
    (e, href) => {
      setId(null);
      e.preventDefault();
      if (pathname === href) {
        router.replace(href);
        router.refresh();
      } else {
        router.push(href);
      }
    },
    [pathname, router]
  );

  return (
    <nav className="navbar_main_div flex items-center space-x-6">
      {navItems.map((item, index) => (
        <div
          key={index}
          className={`flex items-center h-[28px] ${
            index !== navItems.length - 1
              ? "border-r-2 border-[#22356A] pr-6"
              : ""
          }`}
        >
          <Link
            href={item.href}
            prefetch={true}
            onClick={(e) => handleNavClick(e, item.href)}
            className={`text-[#22356A] text-sm sm:text-base md:text-[16px] lg:text-[17px] font-bold hover:text-blue-700 transition-colors duration-200 ${
              pathname === item.href
                ? "text-blue-600 font-semibold pb-1"
                : ""
            }`}
          >
            {item.name}
          </Link>
        </div>
      ))}
    </nav>
  );
};

const MobileNav = ({ open, setOpen }) => {
  const pathname = usePathname();
  const router = useRouter();

  const handleNavClick = useCallback(
    (e, href) => {
      e.preventDefault();
      setOpen(false); // Close drawer
      if (pathname === href) {
        router.replace(href);
        router.refresh();
      } else {
        router.push(href);
      }
    },
    [pathname, router, setOpen]
  );

  if (!open) return null;

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-end">
        {/* Slide-in Drawer */}
        <div className="w-[75%] max-w-xs h-full bg-white shadow-lg p-6 flex flex-col gap-6 relative animate-slide-in">
          {/* Close Icon */}
          <button
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4"
            aria-label="Close menu"
          >
            <svg
              className="w-6 h-6 text-[#22356A]"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Navigation Links */}
          {navItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className={`text-[#22356A] text-base font-semibold hover:text-blue-700 transition-colors ${
                pathname === item.href ? "text-blue-600 font-bold" : ""
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Slide animation */}
      <style jsx>{`
        .animate-slide-in {
          animation: slideIn 0.3s ease-out forwards;
        }

        @keyframes slideIn {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0%);
          }
        }
      `}</style>
    </>
  );
};

export { Navbar, MobileNav };
