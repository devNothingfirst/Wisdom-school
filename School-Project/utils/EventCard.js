"use client";
import Image from "next/image";
import bg from "../public/images/landThirdBg.webp";
import ConvertToString from "./DateString";
import formatDateToYYYYMMDD from "./formatDate";
import { UseData } from "./context";
import { useRouter } from "next/navigation";

const   EventCard = ({ CardData, EventType }) => {

    const { setId } = UseData();
   const router = useRouter();
  
 
function downloadICS(eventData) {
  let { title, date, time, description } = eventData;

  date = formatDateToYYYYMMDD(date)

  
  if (!date || !time || !title) {
    console.error("Missing required fields (title, date, time)");
    return;
  }

 
  const safeTime = time.length === 5 ? `${time}:00` : time;

 
  const isoString = `${date}T${safeTime}`;

  const startDateTime = new Date(isoString);
  if (isNaN(startDateTime.getTime())) {
    console.error("Invalid Date Format:", isoString);
    return;
  }


  const formatICSDate = (date) =>
    date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const dtStart = formatICSDate(startDateTime);
  const dtEnd = formatICSDate(new Date(startDateTime.getTime() + 60 * 60 * 1000)); // 1 hour
  const dtStamp = formatICSDate(new Date());

  const uid = `${Date.now()}@myapp.com`;
  const location = 'Online';


  const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
CALSCALE:GREGORIAN
PRODID:-//MyApp//EN
METHOD:PUBLISH
BEGIN:VEVENT
UID:${uid}
DTSTAMP:${dtStamp}
DTSTART:${dtStart}
DTEND:${dtEnd}
SUMMARY:${title}
DESCRIPTION:${description || ''}
LOCATION:${location}
STATUS:CONFIRMED
SEQUENCE:0
TRANSP:OPAQUE
END:VEVENT
END:VCALENDAR`;

  
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = `${title || 'event'}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}




  return (
    <div className="w-full overflow-x-auto h-full  py-5 snap-x snap-mandatory flex space-x-4 scroll-smooth">
      {CardData.length > 0 ?
      CardData?.map((data, i) => (
        <div
          key={i + 1}
          className="snap-center  group relative flex flex-col overflow-x-scroll shrink-0  gap-5 w-75 md:w-80 min-h-[500px] bg-[#FCFCFC] shadow-lg rounded-xl"
        >
          <div className="absolute h-8 flex  bg-[#F8F8F8]  top-[-10] left-[-12] items-start justify-end  rounded-2xl px-5 py-2 ">
            <p className="text-[#3250AB] font-medium w-full p-1 text-xs group-hover:text-blue-700">
              {data.eventType} Event
            </p>
          </div>
          <Image
            src={ data?.eventImage  || bg}
            width={100}
            height={100}
            alt="coverImg"
            className="max-h-[40%] w-full bg-cover object-cover aspect-auto"
          />
          <h2 className="text-1xl font-medium text-[#22356A] px-5">
            {data?.title}
          </h2>
          <div className="flex w-full justify-between px-5">
            <span className="text-[#999CA4] text-base" suppressHydrationWarning>Date:{ConvertToString(data?.date)}</span>
            {data.eventType === "upcoming" && (
              <span className="text-[#999CA4] text-base" suppressHydrationWarning>
                Time:{data?.time}
              </span>
            )}
          </div>
          <p className="text-1xl text-[#3250AB] px-5 leading-relaxed text-wrap">
            {data?.description}
          </p>
          <div className=" items-center  flex w-full justify-center text-[#FCFCFC] px-5">
            {EventType === "upcoming" ? (
              <button
                onClick={() => {
                  downloadICS(data);
                }}
                className="w-[90%] h-12 bg-[#3250AB] rounded-2xl text-1xl absolute bottom-6  group-hover:bg-blue-700 cursor-pointer "
              >
                Add Calender
              </button>
            ) : (

               <button onClick={() => {
                setId(data._id);
                router.push('/gallery');
               }} className="w-[90%] flex items-center justify-center absolute bottom-6  h-12 bg-[#3250AB] rounded-2xl text-1xl  group-hover:bg-blue-700 cursor-pointer"> 
                View Gallery
               </button>

            )}
          </div>
        </div>
      )) : (
        <div className="flex items-center min-h-[600px] justify-center w-full  py-5 ">
          <p className="text-gray-500 text-xl">The stage is empty… for now. The show will begin soon!</p>
        </div>
      )}  
    </div>
  );
};

export default EventCard;
