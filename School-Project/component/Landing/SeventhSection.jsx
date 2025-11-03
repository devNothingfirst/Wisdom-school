"use client";

const SeventhSection = () => {
  return (
    <div className="group flex-wrap flex-col relative w-full h-auto min-h-[700px] overflow-hidden bg-white px-5 md:px-20 py-5 ">
      <h2 className="text-wrap w-full font-small py-2 text-2xl text-[#22356A]transition-all duration-2000 ">
        OUR SCHOOL LOCATION
      </h2>

  
      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.009126417001!2d77.330506!3d9.0629311!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0685f13850615b%3A0xb3fc6694049e3adb!2sWisdom%20Matriculation%20Higher%20Secondary%20School!5e0!3m2!1sen!2sin!4v1756565364413!5m2!1sen!2sin"
      
        width="600"
        height="450"
        style={{ border: 0 }}
        loading="lazy"
        className="  rounded-t-2xl md:rounded-t-none   md:absolute md:top-0 md:left-0 md:h-full w-full bg-cover bg-center object-cover
        md:transition-all  md:duration-700 md:group-hover:w-[40%] aspect-auto   md:group-hover:mt-15 md:group-hover:h-[70%] md:group-hover:rounded-l-2xl md:group-hover:ml-20"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
      

      <div
        className=" rounded-b-2xl md:rounded-b-none h-full md:absolute md:right-5 md:top-5 md:w-0 md:h-screen  flex  md:transition-all md:duration-700
            md:group-hover:rounded-r-2xl md:group-hover:bg-[#FCFCFC] shadow-lg md:group-hover:mt-15 md:group-hover:h-[70%] md:group-hover:p-5  md:group-hover:w-[56.5dvw]
           md:group-hover:right-0 md:group-hover:top-0 md:group-hover:mr-20 "
      >
        <div className="flex flex-col p-5 md:opacity-0 md:group-hover:opacity-100 md:transition-opacity md:duration-500 gap-5">
          <h2 className="text-2xl font-normal text-[#22356A] leading-8">
            We're Just a Step Away!
          </h2>
          <p className="text-lg font-medium text-[#3250AB] leading-8">
            Panpozhi road,<br/> Kadayanallur,Tenkasi(DT),<br/> Tamilnadu-627751
          </p>
          <p className="text-lg font-medium text-[#3250AB] leading-8">
            Our school is located in a safe and accessible area, making it<br/>
             easy for students and parents to reach us. Whether you’re<br/> 
             visiting for admissions or a school event, we’re always happy to<br/>
              welcome you.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SeventhSection;
