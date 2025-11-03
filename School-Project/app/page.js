"use client";

import dynamic from "next/dynamic";

import FirstSection from "@/component/Landing/FirstSection.jsx";

const SecondSection = dynamic(() =>
  import("@/component/Landing/SecondSection.jsx")
);
const ThirdSection = dynamic(() =>
  import("@/component/Landing/ThirdSection.jsx")
);
const FourthSection = dynamic(() =>
  import("@/component/Landing/FourthSection.jsx" ,{ ssr: false })
);
const FifthSection = dynamic(() =>
  import("@/component/Landing/FifthSection.jsx")
);
const SixthSection = dynamic(() =>
  import("@/component/Landing/SixthSection.jsx")
);
const SeventhSection = dynamic(() =>
  import("@/component/Landing/SeventhSection.jsx")
);

export default function Home() {

   

  return (
    <div className="flex items-center flex-col justify-center">
      <FirstSection />
      <SecondSection />
      <ThirdSection />
      <FourthSection />
      <FifthSection />
      <SixthSection />
      <SeventhSection />
    </div>
  );
}
