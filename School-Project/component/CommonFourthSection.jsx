import React from "react";

const CommonFourthSection = ({ contentData = [] }) => {
  return (
    <div className="commonfourthsection_main flex items-center justify-center w-full px-5 py-4  md:px-20 md:py-12">
      <div className="w-full  flex flex-col gap-10">
        {contentData.map((item, idx) => (
          <div className="commonfourthsection_first" key={idx}>
            <h2 className="text-[18px] font-semibold text-[#22356A] mb-3">
              {item?.head}
            </h2>
            <p className="text-[16px] leading-[28px] text-[#3250AB]">
              {item?.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommonFourthSection;
