"use client";

import React, { useState } from "react";

const BookmarkButton = ({
  anime_image,
  anime_title,
  anime_mal_id,
  user_email,
  createBookmark,
}) => {
  const [isBookmarked, setIsBookmarked] = useState(createBookmark); // State untuk status bookmark
  const [isLoading, setIsLoading] = useState(false); // State untuk status loading

  const handleBookmark = async (event) => {
    event.preventDefault();

    setIsLoading(true); // Set loading true saat aksi dimulai

    try {
      const data = { anime_image, anime_title, anime_mal_id, user_email };
      const method = isBookmarked ? "DELETE" : "POST";

      const response = await fetch("/api/v1/bookmark", {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const bookmark = await response.json();
      console.log(bookmark); // Cek data respons

      if (
        (method === "POST" && bookmark.isCreated) ||
        (method === "DELETE" && bookmark.isDeleted)
      ) {
        setIsBookmarked(!isBookmarked);
      } else {
        alert("Error handling bookmark");
      }
    } catch (error) {
      console.error("Error creating bookmark:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleBookmark}
      disabled={isLoading}
      className={`mt-2 text-lg text-color-primary bg-color-secondary px-2 rounded hover:bg-color-accent transition-all 
        ${isBookmarked ? `btn-clicked` : `btn-default`}`}
    >
      {isLoading
        ? "Loading..."
        : isBookmarked
        ? "Bookmarked"
        : "Add To Bookmark"}
    </button>
  );
};

export default BookmarkButton;
