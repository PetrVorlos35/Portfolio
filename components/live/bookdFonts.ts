// Typefaces a bookd shop can choose from. Not preloaded: the browser fetches one only when the preview uses it.
import { Archivo_Black, Bebas_Neue, Bricolage_Grotesque, Cormorant_Garamond, DM_Serif_Display, Figtree, Inter, Lora, Onest, Oswald, Playfair_Display, Righteous, Work_Sans } from "next/font/google";

const onest = Onest({ variable: "--font-onest", subsets: ["latin", "latin-ext"], preload: false });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin", "latin-ext"], preload: false });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin", "latin-ext"], preload: false });
const oswald = Oswald({ variable: "--font-oswald", subsets: ["latin", "latin-ext"], preload: false });
const archivo = Archivo_Black({ variable: "--font-archivo-black", weight: "400", subsets: ["latin", "latin-ext"], preload: false });
const dmSerif = DM_Serif_Display({ variable: "--font-dm-serif", weight: "400", subsets: ["latin", "latin-ext"], preload: false });
const bebas = Bebas_Neue({ variable: "--font-bebas", weight: "400", subsets: ["latin", "latin-ext"], preload: false });
const righteous = Righteous({ variable: "--font-righteous", weight: "400", subsets: ["latin", "latin-ext"], preload: false });
const inter = Inter({ variable: "--font-inter", subsets: ["latin", "latin-ext"], preload: false });
const work = Work_Sans({ variable: "--font-work", subsets: ["latin", "latin-ext"], preload: false });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin", "latin-ext"], preload: false });
const lora = Lora({ variable: "--font-lora", subsets: ["latin", "latin-ext"], preload: false });
const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin", "latin-ext"], preload: false });

export const shopFonts = [onest, bricolage, playfair, oswald, archivo, dmSerif, bebas, righteous, inter, work, figtree, lora, cormorant].map((f) => f.variable).join(" ");
