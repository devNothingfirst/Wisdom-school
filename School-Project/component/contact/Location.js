import React from "react";

const Location = () => {
  return (
    <section className="w-full flex min-h-[750px]  flex-col px-5 md:px-20 py-8">
      <h2 className="font-medium text-xl text-[#22356A]">LOCATION MAP</h2>
      <p className="font-medium text-[#3250AB] text-base py-8">
        Find us on the map below! Click on the map to <br />
        get directions to our campus
      </p>

      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.009126417001!2d77.330506!3d9.0629311!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0685f13850615b%3A0xb3fc6694049e3adb!2sWisdom%20Matriculation%20Higher%20Secondary%20School!5e0!3m2!1sen!2sin!4v1756565364413!5m2!1sen!2sin"
        width="600"
        height="450"
        style={{ border: 0 }}
        loading="lazy"
        className="w-full bg-cover bg-center object-cover"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </section>
  );
};

export default Location;
