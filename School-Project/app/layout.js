
import Footer from "@/component/Footer/Footer";
import "./globals.css";
import Header from "@/component/header/Header";

import { Josefin_Sans } from "next/font/google";
import { DataProvider } from "@/utils/context";
import Announcement from "@/component/Announcement/Announce";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-josefin",
});

export const metadata = {
  title: "Wisdom Matric School - Kadayanallur",
  description: "site By Nothing First",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${josefin?.variable}`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Announcement />
        <DataProvider>
        <Header />
        {children}
        <Footer/>
        </DataProvider>
      </body>
    </html>
  );
}
