"use client";

import { PlayCircle } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";

const AnimeList = ({ api }) => {
  return (
    <div className="group grid xl:grid-cols-5 md:grid-cols-4 sm:grid-cols-3 grid-cols-2 px-6">
      {api.data?.map((anime, index) => {
        return (
          <Link
            href={`/anime/${anime.mal_id}`}
            className="parentAnime hover:opacity-1 hover:scale-105 w-full h-full group-hover:[&:not(:hover)]:opacity-30 transition-all 
            relative flex justify-center items-center cursor-pointer text-color-primary"
            key={index}
          >
            <Image
              className="imageAnime mt-4"
              src={anime.images.webp.image_url}
              alt="... "
              width={350}
              height={350}
            />
            {anime.episodes ? (
              <div className="mt-4 absolute top-0 left-4 bg-color-dark w-28 bg-opacity-50">
                <h1>🖥️Episode {anime.episodes}</h1>
              </div>
            ) : null}
            {anime.score ? (
              <div className="mt-4 absolute right-0 top-0 bg-color-accent w-14">
                <h1>⭐{anime.score}</h1>
              </div>
            ) : null}
            <PlayCircle
              className="icon absolute top-10 opacity-0 visible"
              size={100}
            />
              <div className="childAnime absolute bottom-0 flex justify-center items-center bg-color-dark bg-opacity-80 xl:h-14 h-11 w-full">
                <h3 className="titleAnime max-h-12 overflow-hidden absolute top-0 xl:text-xl text-md p-4 text-center">
                  {anime.title}
                </h3>
              </div>
          </Link>
        );
      })}
    </div>
  );
};
export default AnimeList;
