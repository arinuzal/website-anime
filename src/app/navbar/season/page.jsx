import AnimeList from "@/components/AnimeList";
import { getAnimeResponse } from "@/libs/api-libs";

const Page = async () => {
  const anime = await getAnimeResponse("seasons/now");
  console.log(anime);

  return (
    <div>
      <AnimeList api={anime} />
    </div>
  );
};
export default Page;
