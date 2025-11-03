import Image from "next/image";
import bgImage from "../../public/images/admission/1.webp";
const Admission = () => {
  return (
   
      <section className="flex min-h-[750px] flex-col gap-5 py-8 px-5 md:px-20">
        <Image
          src={bgImage}
          alt="admissionBg"
          className="w-full bg-center bg-cover object-cover h-[500px]  transition-all duration-700 "
        />
        <h2 className="text-xl font-medium text-[#22356A]">ADMISSION</h2>

        <table className="w-full table-auto border border-orange-400 ">
          <thead>
            <tr className="bg-[#22356A] text-white">
              <th className="px-4 py-2 border border-gray-300">Class</th>
              <th className="px-4 py-2 border border-gray-300">Age</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-[#F3F2ED]">
              <td className="px-4 py-2 border border-gray-300 text-center">
                Pre Kg
              </td>
              <td className="px-4 py-2 border border-gray-300 text-center">
                Completed two and half years of age as on 31st May
              </td>
            </tr>
            <tr className="bg-[#D9D9D9]">
              <td className="px-4 py-2 border border-gray-300 text-center">LKG</td>
              <td className="px-4 py-2 border border-gray-300 text-center">
                Completed three years of age as on 31st May
              </td>
            </tr>
            <tr className="bg-[#F3F2ED]">
              <td className="px-4 py-2 border border-gray-300 text-center">UKG</td>
              <td className="px-4 py-2 border border-gray-300 text-center">
                Completed four years of age as on 31st May
              </td>
            </tr>
            <tr className="bg-[#D9D9D9]">
              <td className="px-4 py-2 border border-gray-300 text-center">
                Class 1
              </td>
              <td className="px-4 py-2 border border-gray-300 text-center">
                Completed three years of age as on 31st May
              </td>
            </tr>
          </tbody>
        </table>
      </section>
   
  );
};

export default Admission;
