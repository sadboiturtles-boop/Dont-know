'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/links', label: 'Links' },
  { href: '/about', label: 'About' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-black/30">
      <nav className="container flex items-center justify-between py-4">
        <Link href="/" className="text-xl font-bold tracking-tight">
          <span className="text-emerald-400">SBT</span> · TCX
        </Link>
        <button className="md:hidden p-2 rounded-xl bg-white/10" onClick={() => setOpen(!open)} aria-label="Menu">
          ☰
        </button>
        <ul className={`md:flex gap-6 ${open ? 'block pt-4' : 'hidden md:flex'}`}>
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={`navlink ${pathname === l.href ? 'text-emerald-300' : ''}`}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
