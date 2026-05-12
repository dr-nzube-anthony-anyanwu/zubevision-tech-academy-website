import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZubeVision Tech Academy",
  description:
    "Build real-world AI systems with ZubeVision Tech Academy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const chatWidgetSrc =
    process.env.NEXT_PUBLIC_CHAT_WIDGET_SRC ||
    "http://localhost:3003/chat-widget.js";
  const chatWidgetUrl =
    process.env.NEXT_PUBLIC_CHAT_WIDGET_URL || "http://localhost:3003/widget";
  const chatClientId = process.env.NEXT_PUBLIC_CHAT_CLIENT_ID || "zubevision";
  const chatWidgetColor =
    process.env.NEXT_PUBLIC_CHAT_WIDGET_COLOR || "#0f172a";

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body suppressHydrationWarning>
        {children}

        <Script
          src={chatWidgetSrc}
          data-client-id={chatClientId}
          data-widget-url={chatWidgetUrl}
          data-color={chatWidgetColor}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
