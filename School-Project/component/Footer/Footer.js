import Image from "next/image";
import facebook from "../../public/images/facebook.svg";
import whatsapp from "../../public/images/whatsapp.svg";
import insta from "../../public/images/instagram.svg";
import logo from "../../public/images/footer_logo.webp";
import Link from "next/link";

const Footer = () => {

  const navItems = [
  { name: "About Us", href: "/about" },
  { name: "Academic", href: "/academic" },
  { name: "Admission", href: "/admission" },
  { name: "Event", href: "/event" },
  { name: "Contact Us", href: "/contactus" },
  { name: "Gallery", href: "/gallery" },
];

  return (
    <footer className="flex flex-col ">
      <div className="flex  flex-col bg-[#4F5055] w-full justify-between min-h-[22dvw] px-8 md:px-20 gap-5 md:flex-row items-center py-[3.75rem] ">
        <div className="flex flex-row md:flex-col p-2  w-full gap-5 order-1 md:order-2 md:w-1/3">
          <div className="flex flex-col lg:flex-row w-full items-center justify-between">
                {navItems.map((item,ind) => (
            <Link
              key={ind}
              href={item?.href}
              prefetch={true}
              className={`text-white text-base  hover:text-blue-700 transition-colors `}
            >
              {item?.name}
            </Link>
          ))}
          </div>
        </div>

        <div className="flex w-full justify-between order-2 md:order-1 md:w-1/2">
          <div className="flex flex-col gap-2 w-1/2">
            <div className="flex flex-col gap-2 w-full md:flex-row md:items-center">
              <Image src={logo} alt="footer_logo" className=" h-20 w-18" />
              <h2 className="text-[#FFFFFF] font-medium text-base capitalize">
                wisdom matric school
              </h2>
            </div>
            <a
              href="https://nothingfirst.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-light text-xs text-[#FFFFFF]"
            >
              site By Nothing First
            </a>
          </div>
          <div className="flex flex-col gap-2  w-1/2">
            <h2 className="text-sm font-medium text-[#ffff]">
              CONNECT WITH US
            </h2>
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
            <div className="flex justify-start items-center gap-2  mt-2">
              <a
                href="https://www.instagram.com/wisdomschoolkadayanallur/?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw%3D%3D#"
                 target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-[24px] h-[24px]"
              >
                <Image alt="img" className=" h-full w-full" src={insta} />
              </a>
              <a
                href="https://www.facebook.com/wisdomschool.kadayanallur.1?rdid=8oYzPLKZZXlFA0HW&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1BsQNEYSPt%2F#"
                 target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-[24px] h-[24px]"
              >
                <Image alt="img" className=" h-full w-full" src={facebook} />
              </a>
              <a
                href="https://wa.me/+917010358772"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-[24px] h-[24px]"
              >
                <Image alt="img" className=" h-full w-full" src={whatsapp} />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center bg-[#FCFCFC] py-[0.6rem]">
        <h2 className="font-medium text-sm text-[#4F5055]">
          © 2024 wisdom matric school. All Rights Reserved.
        </h2>
      </div>
    </footer>
  );
};

export default Footer;
