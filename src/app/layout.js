import "./globals.css";
import { Poppins, Playfair_Display } from "next/font/google";

import TopBanner from "@/Components/TopBanner";
import FloatingButton from "@/Components/FloatingButton";


export const metadata = {
  title: "White Dental & Aesthetics",
  description: "Premium dental care and aesthetic treatments",

  icons: {
    icon: [
      {
        url: "/main-logo.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/main-logo.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/main-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],

    shortcut: "/main-logo.png",
    apple: "/main-logo.png",
  },
};

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${poppins.className} ${playfair.variable}`}>
        <TopBanner />
       

        <FloatingButton />
        {children}
      </body>
    </html>
  );
}