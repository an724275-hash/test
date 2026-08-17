import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Маркос Молл — магазины, кафе и развлечения",
  description: "Официальный сайт торгового центра Маркос Молл. Магазины, кафе, развлечения, акции и события.",
  openGraph: {
    title: "Маркос Молл — хороший день начинается здесь",
    description: "Покупки, любимые вкусы и развлечения для всей семьи.",
    images: [{ url: "/og.png", width: 1734, height: 907, alt: "Маркос Молл" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
