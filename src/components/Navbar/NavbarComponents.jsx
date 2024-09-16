"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const NavbarComponents = () => { 
  const pathname = usePathname()
  const isActive = (path) => pathname === path;
  
  return (
    <>
      <div
        className={`page px-6 py-3 transition-all ${
          isActive("/") ? "bg-color-accent" : "hover:bg-color-accent"
        }`}
      >
        <Link href="/">HOME</Link>
      </div>
      <div
        className={`page px-6 py-3 transition-all ${
          isActive("/anime-list") ? "bg-color-accent" : "hover:bg-color-accent"
        }`}
      >
        <Link href="/anime-list">ANIME LIST</Link>
      </div>
      <div
        className={`page px-6 py-3 transition-all ${
          isActive("/upcoming-anime") ? "bg-color-accent" : "hover:bg-color-accent"
        }`}
      >
        <Link href="/upcoming-anime">UP-COMING ANIME</Link>
      </div>
      <div
        className={`page px-6 py-3 transition-all ${
          isActive("/on-going-anime") ? "bg-color-accent" : "hover:bg-color-accent"
        }`}
      >
        <Link href="/on-going-anime">ON-GOING ANIME</Link>
      </div>
      <div
        className={`page px-6 py-3 transition-all ${
          isActive("/seasonal-anime") ? "bg-color-accent" : "hover:bg-color-accent"
        }`}
      >
        <Link href="/seasonal-anime">SEASONAL ANIME</Link>
      </div>
      <div className="page px-6 py-3 hover:bg-color-accent transition-all">
        <Link
          href="https://discord.gg/eY4dQ8ztKj"
          target="_blank"
          rel="noopener noreferrer"
        >
          FANPAGE
        </Link>
      </div>
    </>
  );
};
export default NavbarComponents

