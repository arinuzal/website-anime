"use client";

import AnimeList from "@/components/AnimeList";
import HeaderMenu from "@/components/Utilities/HeaderMenu";
import Pagination from "@/components/Utilities/Pagination";
import { getAnimeResponse } from "@/libs/api-libs";
import { useEffect, useState } from "react";

const Page = () => {
  const [page, setPage] = useState(1);
  const [topAnime, setTopAnime] = useState([]);

  const fetchData = async () => {
    try {
      const anime = await getAnimeResponse("top/anime", `page=${page}`);
      console.log("Fetched Anime Data:", anime); // Log data untuk debugging
      setTopAnime(anime);
    } catch (error) {
      console.error("Failed to fetch anime data:", error); // Error handling
    }
  };
  useEffect(() => {
    fetchData();
  }, [page]);

  return (
    <>
      <HeaderMenu title={`Top Anime #${page}`} />
      {topAnime ? (
        <>
          <AnimeList api={topAnime} />
          <Pagination
            page={page}
            lastPage={topAnime.pagination?.last_visible_page}
            setPage={setPage}
          />
        </>
      ) : (
        <p className="text-color-primary text-xl">Loading...</p>
      )}
    </>
  );
};
export default Page;
