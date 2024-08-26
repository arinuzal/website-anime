import { getAnimeResponse } from "@/libs/api-libs";
import Link from "next/link";

const Page = async () => {
  const anime = await getAnimeResponse("seasons");

  return (
    <div className="grid grid-cols-5 gap-4 text-color-primary px-10">
      {anime.data.map((seasonsAnime) => {
        return (
          <Link href={`/seasons/${seasonsAnime.year}/${seasonsAnime.seasons}`} className="gap-4">
            <h3 className="text-color-primary hover:text-color-accent transition-all">
              {seasonsAnime.year}
            </h3>
            <h3 className="text-color-primary hover:text-color-accent transition-all">
              {seasonsAnime.seasons} 
            </h3>
          </Link>
        );
      })}
    </div>
  );
};
export default Page;
