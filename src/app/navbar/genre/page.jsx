import { getAnimeResponse } from "@/libs/api-libs";
import Link from "next/link";


const Page = async () => {
  const anime = await getAnimeResponse("genres/anime");

  return (
    <div className="grid md:grid-cols-5 sm:grid-cols-4 grid-cols-3 gap-1 px-10 py-4">
      {anime.data.map((genreAnime) => {
        return (
            <Link href="/">
                <h3 className="text-color-primary hover:text-color-accent transition-all">{genreAnime.name}</h3>
            </Link>
        )
      })}
    </div>
  );
};
export default Page;
