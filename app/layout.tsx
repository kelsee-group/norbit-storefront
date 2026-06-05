import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "NORBIT STORE",
  description: "Field, Travel, Chill - Exclusive Technical Apparel",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans text-black bg-white">
        {/* Header - 固定於頂部 */}
        <header className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-50 mix-blend-difference text-white">
          <Link href="/" className="text-xl font-black uppercase tracking-tighter">
            NORBIT
          </Link>
          <nav className="flex gap-8 text-xs font-bold uppercase tracking-widest">
            <Link href="/" className="hover:underline">Shop</Link>
            <Link href="#" className="hover:underline">SS26</Link>
            <Link href="#" className="hover:underline">About</Link>
          </nav>
        </header>

        {/* 頁面主要內容 */}
        {children}

        {/* Footer - 頁尾 */}
        <footer className="p-10 border-t border-gray-200 mt-20 text-[10px] uppercase tracking-widest">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <div>© 2026 norbit</div>
            <div>Field, Travel, Chill</div>
            <div className="flex flex-col gap-2">
              <Link href="#" className="hover:underline">Instagram</Link>
              <Link href="#" className="hover:underline">Contact</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}