"use client"

import { DiscordLogo, InstagramLogo, LinkedinLogo } from "@phosphor-icons/react";

const Footer = () => {
  return (
    <footer className="w-full text-color-primary h-60 mt-16">
      <div className="bg-color-accent h-1 mt-10"></div>
      <div className="flex justify-center items-center mt-8">
        <p className="text-xl">Follow Us :</p>
      </div>
      <div className="flex justify-center items-center mt-2 gap-2">
        <LinkedinLogo size={32} />
        <InstagramLogo size={32} />
        <DiscordLogo size={32} />
      </div>
      <nav className="bg-color-tersier h-48 gap-4">
        <ul className="flex justify-around items-center mt-12 h-full w-full">
          <li className="">
            <a href="/" className="text-xl font-bold">
              About
            </a>
            <div className="w-60">
              <div className="bg-color-secondary w-full h-1"></div>
              <p>RamAnimeList-kumpulan-kumpulan anime populer lengkap</p>
            </div>
          </li>
          <li className="">
            <a href="/" className="text-xl font-bold">
              Tips
            </a>
            <div className="w-60">
              <div className="bg-color-secondary w-full h-1"></div>
              <p>Simpan dan Bookmark halaman RamAnimeList yaa!</p>
            </div>
          </li>
          <li className="whitespace-normal">
            <a href="/" className="text-xl font-bold">
              Privacy Policy
            </a>
            <div className="w-60">
              <div className="bg-color-secondary w-full h-1"></div>
              <p>Kami menghargai, menjaga privasi dan data anda</p>
            </div>
          </li>
        </ul>
      </nav>
      <div className="bg-color-dark flex justify-center items-center bottom-4 w-full h-20">
        <p className="text-lg">
          &copy; 2024 RamAnimeList. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};
export default Footer;
