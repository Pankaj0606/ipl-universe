import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Barlow_Condensed, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const barlow = Barlow_Condensed({ 
  subsets: ["latin"], 
  weight: ["400", "700"], 
  variable: "--font-barlow" 
});

const dmSans = DM_Sans({ 
  subsets: ["latin"], 
  variable: "--font-dm" 
});

const jetbrains = JetBrains_Mono({ 
  subsets: ["latin"], 
  variable: "--font-mono" 
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${barlow.variable} ${dmSans.variable} ${jetbrains.variable}`}>
      <body className="bg-[#050505] text-white antialiased font-heading tracking-wide">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}