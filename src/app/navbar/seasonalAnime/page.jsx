import Header from "@/components/AnimeList/Header";
import { getAnimeResponse } from "@/libs/api-libs";
import Link from "next/link";


const Page = async () => {
  const anime = await getAnimeResponse("seasons");

  return (
   <>
      <Header title="Seasonal Anime" />
      <div className="flex flex-col grid grid-cols-4 gap-4 text-color-primary px-10 py-4  ">
        {anime.data.map((Anime, index) => {
          return (
            <div key={index} className="gap-4 bg-color-tersier">
              <div className="flex flex-col">
                <h1 className="text-xl text-color-primary bg-color-secondary text-center">
                  Seosonal {Anime.year}
                </h1>
                  {Anime.seasons.map((seasonsAnime, index) => (
                    <Link
                    href={`/seasons/${Anime.year}/${seasonsAnime}`}
                    key={index}
                    className="text-lg text-color-primary tracking-wide hover:text-color-accent transition-all"
                    >
                    -{seasonsAnime}
                  </Link>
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
