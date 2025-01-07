"use client";

import { useEffect, useState } from "react";
import AnimeList from "@/components/AnimeList";
import Header from "@/components/AnimeList/Header";
import { getAnimeResponse, getNestedAnimeResponse, reproduce } from "../libs/api-libs";

const Page = async () => {
  const anime = await getAnimeResponse("top/anime", "limit=10");
  let recommendationsAnime = await getNestedAnimeResponse(
    "recommendations/anime",
    "entry"
  );
  recommendationsAnime = reproduce(recommendationsAnime, 10)

  return (
    <>
          <section>
            <Header
              title="Top Anime"
              linkHref="/anime-list"
              linkTitle="View more"
            />
            <AnimeList api={anime} />
          </section>

          <section>
            <Header title="Recommendations" />
            <AnimeList api={recommendationsAnime} />
          </section>
        </>
  );
};

export default Page;