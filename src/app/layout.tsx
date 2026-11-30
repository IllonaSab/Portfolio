import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Illona Saboundjian - Développeuse Full Stack",
  description:
    "Portfolio d'Illona Saboundjian, Développeuse Full Stack TypeScript, React, Next.js & Node.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="font-sans bg-[#F6F2EC] text-[#18181B] min-h-screen flex flex-col selection:bg-[#C46851] selection:text-[#F6F2EC]">
        {children}
      </body>
    </html>
  );
}