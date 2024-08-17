"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const CommentInput = ({ username, anime_title, anime_mal_id, user_email }) => {
  const [isCreated, setIsCreated] = useState(false);
  const [comment, setComment] = useState("");
  const router = useRouter();
  
  const handleInput = (event) => {
    setComment(event.target.value);
  };

  const handlePost = async (event) => {
    event.preventDefault();

    if (comment.length <= 3 || comment.trim() == "") return;

    setIsCreated(true);

    const data = { username, comment, anime_title, anime_mal_id, user_email };

    const response = await fetch("/api/v1/comment", {
      method: "POST",
      body: JSON.stringify(data),
    });

    const Postcomment = await response.json();

    if (Postcomment.isCreated) {
      setTimeout(function() {
        setIsCreated(false);
        router.refresh();
      }, 3000)

      setComment("");
    }
    return;
  };

  return (
    <div className="mt-6 gap-4 flex flex-col">
      {isCreated && <p className="text-color-primary">Post success, wait a minute...</p>}
      <textarea
        onChange={handleInput}
        className="h-32 w-full bg-color-secondary rounded text-color-primary text-xl px-2"
        value={comment}
      />
      <button
        onClick={handlePost}
        className="w-36 py-2 text-lg font-bold bg-color-secondary text-color-primary rounded hover:bg-color-accent"
      >
        Post Comment
      </button>
    </div>
  );
};
export default CommentInput;
