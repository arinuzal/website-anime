"use client";
import { useEffect, useState } from "react";
import AnimeList from "@/components/AnimeList";
import Header from "@/components/AnimeList/Header";
import { getAnimeResponse, getNestedAnimeResponse, reproduce } from "../libs/api-libs";

const Page = () => {
  const [anime, setAnime] = useState([]);
  const [recommendationsAnime, setRecommendationsAnime] = useState([]);
  const [limit, setLimit] = useState(10); // Default limit

  // Mengatur limit berdasarkan ukuran layar
  useEffect(() => {
    const updateLimit = () => {
      const is2xl = window.matchMedia("(min-width: 1536px)").matches; // Tailwind breakpoint untuk 2xl
      const isXl = window.matchMedia("(min-width: 1280px)").matches; // Tailwind breakpoint untuk xl
      const isLg = window.matchMedia("(min-width: 1024px)").matches; // Tailwind breakpoint untuk xl
      const isMd = window.matchMedia("(min-width: 768px)").matches; // Tailwind breakpoint untuk md
      const isSm = window.matchMedia("(min-width: 640px)").matches; // Tailwind breakpoint untuk sm

      if (is2xl) {
        setLimit(16); // Limit untuk layar 2xl
      } else if (isXl) {
        setLimit(10); // Limit untuk layar xl
      } else if (isLg) {
        setLimit(10); // Limit untuk layar lg
      } else if (isMd) {
        setLimit(8); // Limit untuk layar md
      } else if (isSm) {
        setLimit(9); // Limit untuk layar sm
      } else {
        setLimit(10); // Default limit untuk layar lebih kecil dari sm
      }
    };

    updateLimit(); // Set awal
    window.addEventListener("resize", updateLimit); // Update saat ukuran layar berubah

    return () => {
      window.removeEventListener("resize", updateLimit); // Bersihkan listener
    };
  }, []);

  // Fetch data setiap kali limit berubah
  useEffect(() => {
    const fetchData = async () => {
      const animeData = await getAnimeResponse("top/anime", `limit=${limit}`);
      const recommendations = await getNestedAnimeResponse(
        "recommendations/anime",
        "entry"
      );
      setAnime(animeData);
      setRecommendationsAnime(reproduce(recommendations, limit));
    };

    fetchData();
  }, [limit]);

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