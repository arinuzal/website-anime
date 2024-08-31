"use client";

import AnimeList from "@/components/AnimeList";
import HeaderMenu from "@/components/Utilities/HeaderMenu";
import Pagination from "@/components/Utilities/Pagination";
import { getAnimeResponse } from "@/libs/api-libs";
import { useEffect, useState } from "react";

const Page = async ({ params: { id, genres } }) => {
  const [page, setPage] = useState(1);
  const [genreAnime, setGenreAnime] = useState([]);

  const fetchData = async () => {
    const anime = await getAnimeResponse(`anime/genre/${id}/${genres}`);
    setGenreAnime(anime);
  };
  useEffect(() => {
    fetchData();
  }, [page]);

  return (
    <div className="text-color-primary">
      <HeaderMenu title={`${id} ${genres} #${page}`} />
      <AnimeList api={genreAnime} />
      <Pagination
        page={page}
        lastPage={genreAnime.pagination?.last_visible_page}
        setPage={setPage}
      />
    </div>
  );
};
export default Page;
