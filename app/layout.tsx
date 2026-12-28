import "./globals.css";
import { Poppins } from "next/font/google";

export const metadata = {
  title: "Dzaki Arkan Zaidan — Software & Web Portfolio",
  icons: {
    icon: "/A.png",
  },
};

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} bg-white text-gray-900`}>
        {children}
      </body>
    </html>
  );
}
