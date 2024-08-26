"use client";

import AnimeList from "@/components/AnimeList";
import Pagination from "@/components/Utilities/Pagination";
import { getAnimeResponse } from "@/libs/api-libs";
import { useEffect, useState } from "react";

const Page = async ({ params: { year, seasons } }) => {
  const [page, setPage] = useState(1);
  const [seasonsAnime, setseasonsAnime] = useState([]);
  
  const fetchData = async () => {
    const anime = await getAnimeResponse(`seasons/${year}/${seasons}`);
    setseasonsAnime(anime);
    console.log(anime)
  };
  useEffect(() => {
    fetchData();
  }, [page]);

  return (
    <div className="text-color-primary">
      <AnimeList api={seasonsAnime} />
      <Pagination
        page={page}
        lastPage={seasonsAnime.pagination?.last_visible_page}
        setPage={setPage}
      />
    </div>
  );
};
export default Page;
