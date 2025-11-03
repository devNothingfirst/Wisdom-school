
import React from "react";
import CommonFourthSection from "@/component/CommonFourthSection";
import CommonSecondSection from "@/component/CommonSecondSection";
import CommonThirdSection from "@/component/CommonThirdSection";
import CommonTopSection from "@/component/CommonTopSection";
import CommonFifthSection from "@/component/CommonFifthSection";

// image
import topImg from "../../public/images/abouts/1.webp";
import secondImg from "../../public/images/abouts/2.webp";
import trophyImg from "../../public/images/abouts/3.webp";
import lastImage from "../../public/images/abouts/4.webp";

const About = () => {
  const topSection = [
    {
      title: "ABOUT OUR SCHOOL",
      para: `WISDOM MATRIC SCHOOL is a vibrant and dynamic educational institution that
            fosters a love for learning and personal growth. We are committed to
            providing a nurturing environment where students thrive
            academically, socially, and emotionally. Our dedicated team of
            educators strives to ignite curiosity, cultivate creativity, and
            instill strong values that prepare our students for success in an
            ever-evolving world.`,
    },
    {
      title: "OUR MISSION",
      para: `At WISDOM MATRIC SCHOOL, we provide a high-quality education that fosters
              lifelong learning. Our curriculum inspires curiosity and academic
              growth while promoting critical thinking, problem-solving, and
              communication skills. We create an inclusive environment where
              every student feels valued. In addition to academic excellence, we
              emphasize teamwork, integrity, and global citizenship, preparing
              students to contribute positively to society.`,
    },

    {
      title: " OUR VISION",
      para: `We envision a school where students are inspired to dream, achieve,
            and contribute positively to society. Through innovative teaching,
            comprehensive support, and a commitment to excellence, we aim to
            mold future leaders who will shape tomorrow's world.`,
    },
  ];

  const secondSection = [
    {
      head: "EXPERIENCED AND PASSIONATE EDUCATORS",
      content:
        "Our teachers are highly qualified and deeply committed to student success.",
    },
    {
      head: "COMPREHENSIVE CURRICULUM",
      content:
        "We offer a well-rounded education that includes academics, arts, sports, and extracurricular activities.",
    },
    {
      head: "SAFE AND INCLUSIVE ENVIRONMENT",
      content:
        "We are dedicated to creating a school environment where students feel safe, supported, and encouraged to express themselves.",
    },
    {
      head: "STATE-OF-THE-ART FACILITIES",
      content:
        "Our school is equipped with modern technology and resources to enhance the learning experience.",
    },
  ];
  
  const thirdSection = [
    {
      head: "Our Achievements",
      content: `At WISDOM MATRIC SCHOOL, we take immense pride in the outstanding
            achievements of our students, faculty, and the entire school
            community. These milestones reflect our commitment to excellence in
            education, extracurricular activities, and personal development.`,
    },
  ];

  const fourthSection = [
    {
      head: "Academic Excellence",

      content: `Our students consistently achieve top results in regional and
            national exams, with many excelling in various academic
            competitions. Numerous students have been recognized with awards and
            scholarships for their exceptional academic performances.`,
    },
    {
      head: "Sports Achievements",

      content: `Our school teams have brought home several championships in a
            variety of sports, including football, basketball, and athletics.
            Many of our athletes have also been selected to represent at
            district, state, and national levels, demonstrating their talent and
            dedication.`,
    },
    {
      head: "Extracurricular Activities",

      content: `From science fairs to cultural festivals, our students have won
            accolades in a wide range of extracurricular events. Our debate,
            music, and art teams have received prestigious awards, showcasing
            the diversity of talent within our school.`,
    },
  ];

  const fifthTop = [
    {
      head: "Community Engagement",
      content: `At WISDOM MATRIC SCHOOL, we are dedicated to providing a
                    high-quality education that empowers students to become
                    lifelong learners. Our curriculum inspires curiosity and
                    fosters a love for learning.`,
    },
    {
      head: "Innovative Learning",
      content: `Our focus on modern teaching methods and integrating
                  technology in the classroom has made us a leader in
                  innovation, preparing students for the 21st century.`,
    },
  ];
  const fifthBottom = [
    {
      head: "Community Engagement",
      content: `At WISDOM MATRIC SCHOOL, we are dedicated to providing a
                    high-quality education that empowers students to become
                    lifelong learners. Our curriculum inspires curiosity and
                    fosters a love for learning.`,
    },
  ];
  return (
    <div>
      <CommonTopSection
        imageData={[topImg, secondImg]}
        contentData={topSection}
      />
      <CommonSecondSection innerDiv={secondSection} />
      <CommonThirdSection imageSrc={trophyImg} contentData={thirdSection} />
      <CommonFourthSection contentData={fourthSection} />
      <CommonFifthSection
        imgSrc={lastImage}
        topContent={fifthTop}
        bottomContent={fifthBottom}
      />
    </div>
  );
};

export default About;
