import type { Metadata } from "next";
import { Be_Vietnam_Pro, Montserrat } from "next/font/google";
import { HashScroll } from "@/components/HashScroll";
import "./globals.css";

/** Chữ thường */
const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
});

/** Chữ tiêu đề */
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "vietnamese"],
});

export const metadata: Metadata = {
  title: { default: "Hung-Booking", template: "%s | Hung-Booking" },
  description: "Lên lịch trình du lịch Việt Nam cho cả nhóm bằng AI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      data-scroll-behavior="smooth" // sang trang khác thì Next.js hiện luôn đầu trang, không trượt
      className={`${beVietnam.variable} ${montserrat.variable} antialiased`}
    >
      <body>
        <HashScroll />
        {children}
      </body>
    </html>
  );
}
