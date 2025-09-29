import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "One Piece Encyclopedia",
  description: "MVP consuming One Piece API",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav>
          <Link href="/">Characters</Link> | <Link href="/fruits">Akuma no Mi</Link> | <Link href="/fanmadefruits">Fan-Made Akuma no Mi</Link>
        </nav>
        <hr />
        {children}
      </body>
    </html>
  );
}
