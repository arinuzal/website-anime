"use client";

import React, { useEffect, useState } from "react";

const BookmarkButton = ({
  anime_image,
  anime_title,
  anime_mal_id,
  user_email,
  createBookmark
}) => {  

  const [isClicked, setIsClicked] = useState(createBookmark); // Tambahkan state untuk tombol Click
  const [isLoading, setIsLoading] = useState(false); // Tambahkan state untuk status loading

  const handleBookmark = async (event) => {
    event.preventDefault();
    setIsLoading(true); 

     try {
      
      const data = { anime_image, anime_title, anime_mal_id, user_email };
      const method = isClicked ? "DELETE" : "POST";
      
      const response = await fetch("/api/v1/bookmark", {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      
      const bookmark = await response.json();
      console.log(bookmark);
      
      // Menangani hasil dari API jika perlu
      if ((method === "POST" && bookmark.isCreated) || (method === "DELETE" && bookmark.isDeleted)) {
        setIsClicked(!isClicked);
      } else {
        alert("Error handling bookmark");
      }

    } catch (error) {
      console.error("Error creating bookmark:", error);
    } finally {
      // Mengatur status loading kembali ke false
      setIsLoading(false);
    }  
  }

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
