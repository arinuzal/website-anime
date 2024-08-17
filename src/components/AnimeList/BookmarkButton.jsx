"use client";

import prisma from "@/libs/prisma";
import React, { useEffect, useState } from "react";

const BookmarkButton = async ({
  anime_image,
  anime_title,
  anime_mal_id,
  user_email,
}) => {
  
  // const [isCreated, setIsCreated] = useState(false);
  const [isClicked, setIsClicked] = useState(false); // Tambahkan state untuk tombol Click
  const [isLoading, setIsLoading] = useState(false); // Tambahkan state untuk status loading


    // Ambil status bookmark saat komponen dimuat
    useEffect(() => {
      const fetchBookmarkStatus = async () => {
        try {
          const response = await fetch(`/api/v1/bookmark/status?user_email=${user_email}&anime_mal_id=${anime_mal_id}`);
          const data = await response.json();
          setIsClicked(data.isCreated);
        } catch (error) {
          console.error("Error fetching bookmark status:", error);
        }
      };
  
      fetchBookmarkStatus();
    }, [anime_mal_id, user_email]);
  

  const handleBookmark = async (event) => {
    event.preventDefault();

    try {
      setIsClicked((prevState) => !prevState);

      // Menetapkan status loading ke true
      setIsLoading(true);

      const data = { anime_image, anime_title, anime_mal_id, user_email };

      const response = await fetch("/api/v1/bookmark", {
        method: "POST",
        body: JSON.stringify(data),
      });

      const bookmark = await response.json();

      setIsClicked(bookmark.isCreated);
  
      // Menangani hasil dari API jika perlu
      if (bookmark.isCreated) {
        // Logika jika bookmark berhasil dibuat
        setIsClicked(true);
        // setIsCreated(true);
      } else {
        // Logika jika bookmark gagal
        alert("Error");
      }
    } catch (error) {
      console.error("Error creating bookmark:", error);
    } finally {
      // Mengatur status loading kembali ke false
      setIsLoading(false);
    }
    return;
  };

  return (
    <>
      <button
        onClick={handleBookmark}
        disabled={isLoading}
        className={`mt-2 text-lg text-color-primary bg-color-secondary px-2 rounded hover:bg-color-accent transition-all 
        ${isClicked ? `btn-clicked` : `btn-default`}`}
      >
        {isLoading
          ? "Loading..."
          : isClicked
          ? "Bookmarked"
          : "Add To Bookmark"}
      </button>
    </>
  );
};
export default BookmarkButton;
