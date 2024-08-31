import Header from "@/components/AnimeList/Header";
import { getAnimeResponse } from "@/libs/api-libs";
import Link from "next/link";

const Page = async () => {
  const anime = await getAnimeResponse("genres/anime");
  console.log(anime)
  return (
    <>
      <Header title="Genre Anime" />
      <div className="grid md:grid-cols-5 sm:grid-cols-4 grid-cols-3 gap-1 pl-24 py-4">
        {anime.data.map((genreAnime) => {
          return (
            <Link href={`/anime/genre/${id}/${genres}`}>
              <h3 className="text-lg text-color-primary hover:text-color-accent transition-all">
                {genreAnime.name}
              </h3>
            </Link>
          );
        })}
      </div>
    </>
  );
};
export default Page;
