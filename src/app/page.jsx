import AnimeList from "@/components/AnimeList";
import Header from "@/components/AnimeList/Header";
import { getAnimeResponse, getNestedAnimeResponse, reproduce } from "../libs/api-libs";

const Page = async () => {
  const topAnime = await getAnimeResponse("top/anime", "limit=10");
  let recommendationsAnime = await getNestedAnimeResponse(
    "recommendations/anime",
    "entry"
  );
  recommendationsAnime = reproduce(recommendationsAnime, 10)
  
  return (
    <>
      {/* Anime Most Popular */}
      <section>
        <Header
          title="Top Anime"
          linkHref="/populerAnime"
          linkTitle="View more"
        />
        <AnimeList api={topAnime} />
      </section>

      {/* Anime Rekommendation */}
      <section className="pt-10">
        <Header title="Recommendations" />
        <AnimeList api={recommendationsAnime} />
      </section>
    </>
  );
};
export default Page;
