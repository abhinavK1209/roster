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
        <header className="sticky top-0 z-50 border-b bg-background">
          <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4" aria-label="Main navigation">
            <Link href="/" className="group flex min-w-0 items-center gap-3 font-black tracking-tight">
              <span className="grid size-10 shrink-0 place-items-center rounded-md border bg-card text-sm text-primary">
                RH
              </span>
              <span className="truncate">NBA Roster Hub</span>
            </Link>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              {links.map(([href, label]) => (
                <Link key={href} href={href} className="rounded-md px-3 py-2 transition-colors hover:bg-accent hover:text-accent-foreground">
                  {label}
                </Link>
              ))}
            </div>
          </nav>
        </header>
        <main className="mx-auto min-h-[calc(100vh-132px)] max-w-7xl px-5 py-10">{children}</main>
        <footer className="border-t px-5 py-6 text-center text-sm text-muted-foreground">
          NBA Roster Hub | Manually refreshed, locally generated data
        </footer>
      </body>
    </html>
  );
}
