import { Dancing_Script, Caveat, Quicksand } from "next/font/google";
import "./globals.css";

const dancing = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
  weight: ["400", "700"],
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["400", "600"],
});

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "For Sarah Di 💖",
  description: "A little something made with love, just for you.",
  openGraph: {
    title: "For Sarah Di 💖",
    description: "Someone made you a birthday surprise. Open it!",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${dancing.variable} ${caveat.variable} ${quicksand.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
