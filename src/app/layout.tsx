import localFont from "next/font/local";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const myFont = localFont({
  src: "./fonts/my-font.woff2",
});


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={roboto.className}>
        <nav>Navbar</nav>

        {children}

        <footer>Footer</footer>
      </body>
    </html>
  );
}