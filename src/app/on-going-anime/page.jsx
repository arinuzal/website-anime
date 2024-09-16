import AnimeList from "@/components/AnimeList";
import Header from "@/components/AnimeList/Header";
import { getAnimeResponse } from "@/libs/api-libs";

const Page = async () => {
  const anime = await getAnimeResponse("seasons/now");

  return (
    <div>
      <Header
          title="On-Going Anime"
        />
      <AnimeList api={anime} />
    </div>
  );
};
export default Page;
