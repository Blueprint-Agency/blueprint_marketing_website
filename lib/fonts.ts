import { Archivo } from "next/font/google";

/* The width axis is the voice of the home page and /our-brand: headlines are
   set wide. Kept out of the root layout so no other page pays for it. */
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});
