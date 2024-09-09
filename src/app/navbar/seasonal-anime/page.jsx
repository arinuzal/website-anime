import Header from "@/components/AnimeList/Header";
import { getAnimeResponse } from "@/libs/api-libs";
import Link from "next/link";

const Page = async () => {
  const anime = await getAnimeResponse("seasons");

  return (
    <>
      <Header title="Seasonal Anime" />
      <div className="flex flex-col grid xl:grid-cols-4 md:grid-cols-3 grid-cols-2 gap-4 px-10 py-4">
        {anime.data.map((dataAnime, index) => {
          return (
            <div key={index} className="bg-color-tersier">
              <div className="flex flex-col">
                <h1 className="text-xl text-color-primary bg-color-secondary text-center">
                  Seasonal {dataAnime.year}
                </h1>
                {dataAnime.seasons.map((seasonsAnime, index) => (
                  <div
                    key={index}
                    className="flex justify-center items-center p-1"
                  >
                    <Link
                      href={`/seasons/${dataAnime.year}/${seasonsAnime}`}
                      className="text-lg text-color-primary tracking-wide hover:text-color-accent transition-all"
                    >
                      {seasonsAnime.charAt(0).toUpperCase() +
                        seasonsAnime.slice(1)}
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};
export default Page;
