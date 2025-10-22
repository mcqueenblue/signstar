import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ResponseLogger } from "@/components/response-logger";
import { cookies } from "next/headers";
import FarcasterWrapper from "@/components/FarcasterWrapper";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const requestId = cookieStore.get("x-request-id")?.value;

  return (
    <html lang="en">
      <head>
        {requestId && <meta name="x-request-id" content={requestId} />}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <FarcasterWrapper>{children}</FarcasterWrapper>

        <ResponseLogger />
      </body>
    </html>
  );
}

export const metadata: Metadata = {
  title: "SignStar Landing Hub",
  description:
    "Design a sleek landing page to attract Fans and Stars to SignStar. Highlight NFT autographs, showcase featured stars, and offer CTAs to explore or join. Monetize fame seamlessly.",
  other: {
    "fc:frame": JSON.stringify({
      version: "next",
      imageUrl:
        "https://usdozf7pplhxfvrl.public.blob.vercel-storage.com/thumbnail_4dee290d-82cf-4566-b7eb-ee3ad5f1820d-VPm5YqyYmB8tqk6JdrvQrTF3p9rMoW",
      button: {
        title: "Open with Ohara",
        action: {
          type: "launch_frame",
          name: "SignStar Landing Hub",
          url: "https://college-step-165.app.ohara.ai",
          splashImageUrl:
            "https://usdozf7pplhxfvrl.public.blob.vercel-storage.com/farcaster/splash_images/splash_image1.svg",
          splashBackgroundColor: "#ffffff",
        },
      },
    }),
  },
};
