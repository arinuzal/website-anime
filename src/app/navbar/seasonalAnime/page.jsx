"use client"

import Pagination from "@/components/Utilities/Pagination";
import { getAnimeResponse } from "@/libs/api-libs";
import { useEffect, useState } from "react";

const Page = async () => {
  const [page, setPage] = useState(1)
  const [seasonsAnime, setseasonsAnime] = useState([])

  const fetchData = async () => {
     const anime = await getAnimeResponse("seasons", `page=${page}`)
     setseasonsAnime(anime)
} 

  useEffect(() => {
     fetchData()
  }, [page])

  return (
    <div className="text-color-primary">
      {seasonsAnime.data.map((seasonAnime) => {
        return (
          <div href="/">
            <h3 className="text-color-primary hover:text-color-accent transition-all">
              {seasonAnime.year}
            </h3>
          </div>
        );
      })}
      <Pagination
        page={page}
        lastPage={seasonsAnime.pagination?.last_visible_page}
        setPage={setPage}
      />
    </div>
  );
};
export default Page;
