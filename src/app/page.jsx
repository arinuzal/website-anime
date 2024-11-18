"use client";

import { useEffect, useState } from "react";
import AnimeList from "@/components/AnimeList";
import Header from "@/components/AnimeList/Header";
import { getAnimeResponse, getNestedAnimeResponse, reproduce } from "../libs/api-libs";

const Page = () => {
  const calculateLimit = () => {
    if (typeof window === "undefined") return 10; // Default untuk SSR
    const width = window.innerWidth;
    if (width >= 1536) return 16; // 2xl
    if (width >= 1280) return 10; // xl
    if (width >= 1024) return 10; // lg
    if (width >= 768) return 8;  // md
    if (width >= 640) return 9;  // sm
    return 10; // Default untuk layar kecil
  };

  const [animeData, setAnimeData] = useState({ topAnime: [], recommendations: [] });
  const [limit, setLimit] = useState(() => calculateLimit());
  const [loading, setLoading] = useState(true); // Untuk menandai proses loading

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true); // Tandai sedang loading
      try {
        const [topAnime, recommendations] = await Promise.all([
          getAnimeResponse("top/anime", `limit=${limit}`),
          getNestedAnimeResponse("recommendations/anime", "entry"),
        ]);

        setAnimeData({
          topAnime,
          recommendations: reproduce(recommendations, limit),
        });
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false); // Tandai loading selesai
      }
    };

    fetchData();
  }, [limit]);

  useEffect(() => {
    const updateLimit = () => {
      const newLimit = calculateLimit();
      if (newLimit !== limit) setLimit(newLimit);
    };

    window.addEventListener("resize", updateLimit);
    return () => window.removeEventListener("resize", updateLimit);
  }, [limit]);

  return (
    <>
      {loading ? (
        <div>Loading...</div> // Placeholder loading
      ) : (
        <>
          <section>
            <Header
              title="Top Anime"
              linkHref="/anime-list"
              linkTitle="View more"
            />
            <AnimeList api={animeData.topAnime} />
          </section>

          <section>
            <Header title="Recommendations" />
            <AnimeList api={animeData.recommendations} />
          </section>
        </>
      )}
    </>
  );
};

export default Page;