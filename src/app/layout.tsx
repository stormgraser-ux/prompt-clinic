import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prompt Clinic — Diagnose Your Broken AI Prompts",
  description:
    "Paste your broken prompt and the bad output you got. Get a diagnosis of what went wrong and a fixed prompt that actually works. Free, instant, powered by the Dave Method.",
  openGraph: {
    title: "Prompt Clinic — Diagnose Your Broken AI Prompts",
    description:
      "Paste your broken prompt. Get a diagnosis and a fixed version. Free and instant.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prompt Clinic",
    description: "Paste your broken prompt. Get a diagnosis and a fix.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Lora:ital@1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
