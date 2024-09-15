"use client";

import Link from "next/link";
import InputSearch from "./InputSearch";
import UserActionButton from "./UserActionButton";
import { useRouter } from "next/navigation";
import UserProfile from "./UserProfile";

const Navbar = () => {

  const { pathname } = useRouter();

  const getClassName = (path) => {
    return pathname === path
      ? "bg-color-accent text-color-primary"
      : "bg-color-dark text-color-primary";
  };

  return (
    <div>
      <header className="flex-wrap bg-color-dark flex justify-center items-center lg:h-28 h-44">
      <UserProfile />
        <Link
          href="/"
          className="absolute lg:top-auto top-9 text-center rounded text-color-accent font-bold text-2xl"
        >
          RAM<span className="text-color-primary">ANIMELIST</span>
        </Link>
        <UserActionButton />
      </header>

      <nav className="relative xl:pl-4 pl-0 mb-4 flex items-center xl:flex-row flex-col font-bold text-lg">
        <div
          className={`page px-6 py-3 hover:bg-color-accent transition-all ${getClassName(
            "/"
          )}`}
        >
          <Link href="/">HOME</Link>
        </div>
        <div
          className={`page px-6 py-3 hover:bg-color-accent transition-all ${getClassName(
            "/anime-list"
          )}`}
        >
          <Link href="/anime-list">ANIME LIST</Link>
        </div>
        <div
          className={`page px-6 py-3 hover:bg-color-accent transition-all ${getClassName(
            "/upcoming-anime"
          )}`}
        >
          <Link href="/upcoming-anime">UP-COMING ANIME</Link>
        </div>
        <div
          className={`page px-6 py-3 hover:bg-color-accent transition-all ${getClassName(
            "/on-going-anime"
          )}`}
        >
          <Link href="/on-going-anime">ON-GOING ANIME</Link>
        </div>
        <div
          className={`page px-6 py-3 hover:bg-color-accent transition-all ${getClassName(
            "/seasonal-anime"
          )}`}
        >
          <Link href="/seasonal-anime">SEASONAL ANIME</Link>
        </div>
        <div
          className={`page px-6 py-3 hover:bg-color-accent transition-all ${getClassName(
            "https://discord.gg/eY4dQ8ztKj"
          )}`}
        >
          <Link
            href="https://discord.gg/eY4dQ8ztKj"
            target="_blank"
            rel="noopener noreferrer"
          >
            FANPAGE
          </Link>
        </div>
        <InputSearch />
      </nav>
    </div>
  );
};
export default Navbar;
