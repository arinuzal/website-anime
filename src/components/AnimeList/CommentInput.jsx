"use client";  // Pastikan ini ada di bagian atas

import { useRouter } from "next/navigation";
import { useState } from "react";

const CommentInput = ({ username, anime_title, anime_mal_id, user_email }) => {
  
  const [isCreated, setIsCreated] = useState(false);
  const [comment, setComment] = useState("");
  const [emojiCounts, setEmojiCounts] = useState({
    upvote: 0,
    okee: 0,
    funny: 0,
    love: 0,
    angry: 0,
    sad: 0,
  });

  const handleEmoji = (emoji) => {
    setEmojiCounts((prevCounts) => {
      const totalResponse = Object.values(prevCounts).reduce((sum, count) => sum + count, 0);
  
      if (totalResponse === 0) {
        return { ...prevCounts, [emoji]: 1 }; // Tambah emoji yang diklik
      } else {
        return {
          upvote: 0,
          okee: 0,
          funny: 0,
          love: 0,
          angry: 0,
          sad: 0,
          [emoji]: 1 // Reset semua emoji dan set emoji yang diklik menjadi 1
        };
      }
    });
  };
  
  const totalResponse = Object.values(emojiCounts).reduce((sum, count) => sum + count, 0);

  const router = useRouter();

  const handleInput = (event) => {
    setComment(event.target.value);
  };

  const handlePost = async (event) => {
    event.preventDefault();

    if (comment.length <= 3 || comment.trim() === "") return;

    setIsCreated(true);

    const data = { username, comment, anime_title, anime_mal_id, user_email };

    try {
      const response = await fetch("/api/v1/comment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
    
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    
      const Postcomment = await response.json();
    
      if (Postcomment.isCreated) {
        setTimeout(() => {
          setIsCreated(false);
          router.refresh();
        }, 3000);
    
        setComment("");
      }
    } catch (error) {
      console.error("Error posting comment:", error);
      setIsCreated(false);
      alert("Error posting comment. Please try again.");
    }
  }
  return (
    <div className="gap-4 flex flex-col">
      <div className="flex justify-center items-center flex-col pt-10">
        <h1 className="text-2xl text-color-primary font-bold">
          What do you think?
        </h1>
        <h2 className="text-lg text-color-primary">{totalResponse} Response</h2>
        <div className="grid md:grid-cols-6 grid-cols-3 text-5xl gap-8 pt-6 text-color-primary cursor-pointer">
          <button
            className="hover:text-color-accent hover:scale-105 transition-all"
            onClick={() => handleEmoji("upvote")}
          >
            <h1>👍</h1>
            <h1 className="text-2xl font-bold text-center">
              {emojiCounts.upvote}
            </h1>
            <h1 className="text-lg text-center">Upvote</h1>
          </button>
          <button
            className="hover:text-color-accent hover:scale-105 transition-all"
            onClick={() => handleEmoji("okee")}
          >
            <h1>👌</h1>
            <h1 className="text-2xl font-bold text-center">
              {emojiCounts.okee}
            </h1>
            <h1 className="text-lg text-center">Okee</h1>
          </button>
          <button
            className="hover:text-color-accent hover:scale-105 transition-all"
            onClick={() => handleEmoji("funny")}
          >
            <h1>😁</h1>
            <h1 className="text-2xl font-bold text-center">
              {emojiCounts.funny}
            </h1>
            <h1 className="text-lg text-center">Funny</h1>
          </button>
          <button
            className="hover:text-color-accent hover:scale-105 transition-all"
            onClick={() => handleEmoji("love")}
          >
            <h1>😘</h1>
            <h1 className="text-2xl font-bold text-center">
              {emojiCounts.love}
            </h1>
            <h1 className="text-lg text-center">Love</h1>
          </button>
          <button
            className="hover:text-color-accent hover:scale-105 transition-all"
            onClick={() => handleEmoji("angry")}
          >
            <h1>😤</h1>
            <h1 className="text-2xl font-bold text-center">
              {emojiCounts.angry}
            </h1>
            <h1 className="text-lg text-center">Angry</h1>
          </button>
          <button
            className="hover:text-color-accent hover:scale-105 transition-all"
            onClick={() => handleEmoji("sad")}
          >
            <h1>🥺</h1>
            <h1 className="text-2xl font-bold text-center">
              {emojiCounts.sad}
            </h1>
            <h1 className="text-lg text-center">Sad</h1>
          </button>
        </div>
      </div>
      <p className="text-2xl text-color-primary font-bold mt-4">Comment :</p>
      <div className="w-full h-1 bg-color-accent"></div>
      {isCreated && (
        <p className="text-xl text-color-primary">
          Post success, wait a minute...
        </p>
      )}
      <div className="relative h-40">
        <textarea
          onChange={handleInput}
          className="h-full w-full bg-color-secondary rounded text-color-primary text-xl px-2"
          value={comment}
        />
        <button
          onClick={handlePost}
          className="absolute bottom-0 right-0 w-36 py-2 text-lg font-bold bg-color-tersier text-color-primary rounded hover:bg-color-accent"
        >
          Post Comment
        </button>
      </div>
    </div>
  );
};

export default CommentInput;