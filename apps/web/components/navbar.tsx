import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="text-xl font-semibold">
          Crate
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium">
          <Link href="/add" className="hover:text-primary">
            Add to Crate
          </Link>
          <Link href="/shelves" className="hover:text-primary">
            Shelves
          </Link>
        </nav>
      </div>
    </header>
  );
}
