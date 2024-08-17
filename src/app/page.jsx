import AnimeList from "@/components/AnimeList";
import Header from "@/components/AnimeList/Header";
import { getAnimeResponse, getNestedAnimeResponse, reproduce } from "../libs/api-libs";

const Page = async () => {
  const topAnime = await getAnimeResponse("top/anime", "limit=10");
  let recommendationsAnime = await getNestedAnimeResponse(
    "recommendations/anime",
    "entry"
  );
  // let recommendationsAnime2 = await getAnimeResponse("anime", "limit=10");
  recommendationsAnime = reproduce(recommendationsAnime, 10)
  // console.log(recommendationsAnime);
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
