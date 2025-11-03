import React from "react";
import CommonTopSection from "@/component/CommonTopSection";
import CommonSecondSection from "@/component/CommonSecondSection";
import CommonThirdSection from "@/component/CommonThirdSection";
import CommonFourthSection from "@/component/CommonFourthSection";
import CommonFifthSection from "@/component/CommonFifthSection";
import firstImg from "../../public/images/Academics/1.webp";
import secImg from "../../public/images/Academics/2.webp";
import thirdImg from "../../public/images/Academics/3.webp";
import lastImage from "../../public/images/Academics/4.webp";

const Academic = () => {
  const topSection = [
    {
      title: "Academics",
      para: `At WISDOM MATRIC SCHOOL, we are committed to providing a well-rounded, holistic education that empowers students to excel academically while fostering personal growth and development. Our curriculum is carefully crafted to meet the needs of students in a rapidly evolving world, blending traditional knowledge with modern teaching methodologies.`,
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
  ];
  const secondSection = [
    {
      head: "EXPERIENCED AND PASSIONATE EDUCATORS",
      content:
        "Our faculty blends deep expertise with genuine care for every learner. They inspire curiosity, creativity, and confidence in every classroom. Learning here feels personal, purposeful, and powerful.",
    },
    {
      head: "COMPREHENSIVE CURRICULUM",
      content:
        "From foundational skills to future-ready knowledge, we cover it all. Our curriculum is thoughtfully designed to spark engagement and mastery. Students graduate not just informed—but empowered.",
    },
    {
      head: "SAFE AND INCLUSIVE ENVIRONMENT",
      content:
        "Every student deserves to feel seen, heard, and safe. We foster a culture of respect, diversity, and belonging. Here, differences are celebrated and every voice matters.",
    },
    {
      head: "STATE-OF-THE-ART FACILITIES",
      content:
        "Modern labs, smart classrooms, and vibrant learning spaces await. Our infrastructure supports innovation, collaboration, and exploration. Step into a campus that’s built for the future.  ",
    },
  ];
  const thirdSection = [
    {
      head: "Co-curricular Activities",
      content: `At WISDOM MATRIC SCHOOL, we believe in the importance of holistic development, where academics are enriched by a wide range of co-curricular activities. These activities allow students to explore their talents, develop essential life skills, and enhance their overall personality. We provide diverse opportunities that cater to various interests, ensuring every student finds their passion.`,
    },
  ];

  const fourthSection = [
    {
      head: "Debates & Quizzes",

      content: `For students interested in communication and general knowledge, our debate and quiz teams provide a platform to showcase their talents. Debates enhance critical thinking, public speaking, and persuasive communication skills, while quizzes develop a wide range of knowledge and quick thinking.`,
    },

    {
      head: "Arts & Crafts",

      content: `We offer a creative outlet for students through arts and crafts activities, where they can express themselves and develop fine motor skills. Our art workshops and exhibitions encourage students to explore different mediums and techniques, enhancing their artistic talents.`,
    },
  ];
  const fifthTop = [
    {
      head: "Music & Dance",
      content: `Our school places a strong emphasis on the performing arts, offering students the opportunity to learn and perform various forms of music and dance. Whether it’s classical or contemporary, we nurture talent through regular performances, competitions, and workshops.`,
    },
    {
      head: "Sports & Physical Education",
      content: `hysical fitness is integral to student development. Our school promotes a wide range of sports, from team games like football and basketball to individual activities like athletics and gymnastics. We focus on developing teamwork, leadership, and discipline, ensuring students stay active and healthy.`,
    },
  ];

  return (
    <div>
      <CommonTopSection
        imageData={[firstImg, secImg]}
        contentData={topSection}
      />
      <CommonSecondSection innerDiv={secondSection} />
      <CommonThirdSection imageSrc={thirdImg} contentData={thirdSection} />
      <CommonFourthSection contentData={fourthSection} />
      <CommonFifthSection imgSrc={lastImage} topContent={fifthTop} />
    </div>
  );
};

export default Academic;
