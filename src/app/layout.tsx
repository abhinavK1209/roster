import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "NBA Roster Hub",
  description: "Explore every NBA team and player roster in one clean dashboard."
};

const links = [
  ["/", "Teams"],
  ["/players", "All Players"],
  ["/about", "About"]
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/85 backdrop-blur-xl">
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4" aria-label="Main navigation">
            <Link href="/" className="flex items-center gap-3 font-black tracking-tight">
              <span className="grid size-9 place-items-center rounded-lg bg-gradient-to-br from-electric to-coral text-sm text-white">RH</span>
              <span>NBA Roster Hub</span>
            </Link>
            <div className="flex items-center gap-1 text-sm text-slate-300">
              {links.map(([href, label]) => (
                <Link key={href} href={href} className="rounded-lg px-3 py-2 transition hover:bg-white/10 hover:text-white">
                  {label}
                </Link>
              ))}
            </div>
          </nav>
        </header>
        <main className="mx-auto min-h-[calc(100vh-132px)] max-w-7xl px-5 py-10">{children}</main>
        <footer className="border-t border-white/10 px-5 py-6 text-center text-sm text-slate-500">
          NBA Roster Hub · Manually refreshed, locally generated data
        </footer>
      </body>
    </html>
  );
}
