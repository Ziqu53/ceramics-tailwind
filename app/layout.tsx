import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Дизайн — коллекция керамической посуды",
  description: "Учебный проект: адаптивные карточки товаров на Next.js и Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className="h-full antialiased">
      <body className="min-h-full bg-[#f7f7fa] font-sans text-[#28242c]">
        {children}
      </body>
    </html>
  );
}
