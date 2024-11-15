"use client"

import AnimeList from "@/components/AnimeList";
import Header from "@/components/AnimeList/Header";
import { getAnimeResponse, getNestedAnimeResponse, reproduce } from "../libs/api-libs";
import { useEffect } from "react";

const Page = async () => {
  const anime = await getAnimeResponse("top/anime", "limit=10");
  let recommendationsAnime = await getNestedAnimeResponse(
    "recommendations/anime",
    "entry"
  );
  recommendationsAnime = reproduce(recommendationsAnime, 10)

  useEffect(() => {
    // Pastikan browser mendukung Service Worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/service-worker.js')  // Mendaftarkan service worker
        .then((registration) => {
          console.log('Service Worker berhasil terdaftar:', registration);
        })
        .catch((error) => {
          console.error('Pendaftaran Service Worker gagal:', error);
        });
    }
  }, []);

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
