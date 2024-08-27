import Header from "@/components/AnimeList/Header";
import { getAnimeResponse } from "@/libs/api-libs";
import Link from "next/link";

const Page = async () => {
  const anime = await getAnimeResponse("seasons");

  return (
    <>
      <Header title="Seasonal Anime" />
      <div className="flex flex-col grid grid-cols-5 gap-4 text-color-primary px-10 py-4">
        {anime.data.map((seasonsAnime) => {
          return (
            <Link
              href={`/seasons/${seasonsAnime.year}/${seasonsAnime.seasons}`}
              className="gap-4 px-2 bg-color-tersier hover:bg-color-accent transition-all"
            >
              <h3 className="text-color-primary">
                {seasonsAnime.year}
              </h3>
              <div className="flex justify-center items-center">
              <h3 className="text-color-primary tracking-wide">
                {seasonsAnime.seasons}
              </h3>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
};
export default Page;
