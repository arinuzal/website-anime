"use client";

import {
  DiscordLogo,
  InstagramLogo,
  LinkedinLogo,
} from "@phosphor-icons/react";

const Footer = () => {
  return (
    <footer className="w-full text-color-primary h-60 mt-16 flex-wrap">
      <div className="bg-color-accent h-1 mt-10"></div>
      <div className="flex justify-center items-center mt-8">
        <p className="text-xl">Follow Us :</p>
      </div>
      <div className="flex justify-center items-center mt-2 gap-3">
        <a
          className="hover:text-color-accent rounded transition-all"
          href="https://www.linkedin.com/in/arinuzal-rama-desta-a3419427b/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <LinkedinLogo size={32} />
        </a>
        <a
          className="hover:text-color-accent rounded transition-all"
          href="https://discord.gg/eY4dQ8ztKj"
          target="_blank"
          rel="noopener noreferrer"
        >
        <DiscordLogo size={32} />
        </a>
        <a
          className="hover:text-color-accent rounded transition-all"
          href="https://www.instagram.com/arinuzalrd"
          target="_blank"
          rel="noopener noreferrer"
        >
        <InstagramLogo size={32} />
        </a>
      </div>

      <nav className="flex-col bg-color-tersier md:h-48 h-72 gap-4">
        <ul className="md:flex-row flex-col flex justify-around items-center mt-12 h-full w-full">
          <li className="">
            <a href="/" className="text-xl font-bold">
              About
            </a>
            <div className="w-60">
              <div className="bg-color-secondary w-full h-1"></div>
              <p>RamAnimeList - a complete collection of popular anime.</p>
            </div>
          </li>
          <li className="">
            <a href="/" className="text-xl font-bold">
              Tips
            </a>
            <div className="w-60">
              <div className="bg-color-secondary w-full h-1"></div>
              <p>Save and bookmark the RamAnimeList page!</p>
            </div>
          </li>
          <li className="whitespace-normal">
            <a href="/" className="text-xl font-bold">
              Privacy Policy
            </a>
            <div className="w-60">
              <div className="bg-color-secondary w-full h-1"></div>
              <p>We value and protect your privacy and data.</p>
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
