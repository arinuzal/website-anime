import Image from "next/image";
import Link from "next/link";

const AnimeList = ({ api }) => {
  return (
    <div className="px-9 gap-4 group grid 2xl:grid-cols-8 xl:grid-cols-5 lg:grid-cols-5 md:grid-cols-4 sm:grid-cols-3 grid-cols-2">
      {api.data?.map((anime, index) => {
        return (
          <Link
            href={`/anime/${anime.mal_id}`}
            className="parentAnime hover:opacity-1 hover:scale-105 w-full h-full group-hover:[&:not(:hover)]:opacity-30 transition-transform duration-300 
            relative flex justify-center items-center cursor-pointer text-color-primary"
            key={index}
          >
            <Image
              className="imageAnime w-full h-auto rounded-xl mt-4"
              src={anime.images.webp.image_url}
              alt="... "
              width={350}
              height={350}
            />
            {anime.episodes && (
              <div className="lg:text-md text-sm mt-4 absolute top-0 left-0 bg-color-dark w-24 bg-opacity-50">
                <h1>🖥️Episode {anime.episodes}</h1>
              </div>
            )}
            {anime.score && (
              <div className="lg:text-md text-sm mt-4 absolute right-0 top-0 bg-color-accent w-12 text-center">
                <h1>⭐{anime.score}</h1>
              </div>
            )}
            <div className="childAnime absolute bottom-0 flex justify-center items-center bg-color-dark bg-opacity-80 xl:h-14 h-11 w-full">
              <h3 className="titleAnime max-h-11 overflow-hidden absolute top-0 xl:text-xl text-md p-4 text-center">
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
