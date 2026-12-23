import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { AppToaster } from "@/components/common/app-toaster";
import { QueryProvider } from "@/providers/query-provider";
import "./globals.css";

const pretendard = localFont({
  src: "./fonts/PretendardVariable.woff2",
  variable: "--font-pretendard",
  weight: "45 920",
  display: "swap",
});

// shortcut: 브랜드명·도움 시간 표시에 필요한 글자만 포함. 강조 문구가 늘면 글꼴도 확장한다.
const jua = localFont({
  src: "../assets/fonts/jua-brand.ttf",
  variable: "--font-jua",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "폼앗이",
  description: "응답한 시간만큼 내 설문의 응답을 받는 리서치 품앗이",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${pretendard.variable} ${jua.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <QueryProvider>{children}</QueryProvider>
        <AppToaster />
      </body>
    </html>
  );
}
