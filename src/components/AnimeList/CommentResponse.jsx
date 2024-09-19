"use client";

import { DotsThreeCircle, ThumbsDown, ThumbsUp } from "@phosphor-icons/react";
import { useState } from "react";

const CommentResponse = () => {
  const [showOptions, setShowOptions] = useState(false);
  const [thumbs, setThumbs] = useState(false)

  const handleThumbs = () => {
    setThumbs((prev) => prev + 1)
  }

  const handleCommentResponse = () => {
    setShowOptions((prev) => !prev);
  };

  const handleDeleteComment = () => {
    setShowOptions(false)
  }

  const handleCancelComment = () => {
    setShowOptions(false)
  }

  return (
    <div className="relative text-color-primary flex items-center gap-3 pt-6">
      <button onClick={handleThumbs} className="flex gap-2 hover:text-color-accent transition-all">
        <ThumbsUp size={26} />
        <h1 className="text-lg font-bold">{thumbs}</h1>
      </button>
      <button onClick={handleThumbs} className="flex gap-2 hover:text-color-accent transition-all">
        <ThumbsDown size={26} />
        <h1 className="text-lg font-bold">{thumbs}</h1>
      </button>
      <button className="hover:text-color-accent transition-all font-bold text-lg">
        Balas
      </button>
      <button
        onClick={handleCommentResponse}
        className="hover:text-color-accent transition-all"
      >
        <DotsThreeCircle size={30} />
      </button>

      {showOptions && (
        <div className="absolute left-52 rounded bg-color-secondary text-color-primary text-md">
          <button onClick={handleDeleteComment} className="w-48 hover:bg-color-accent transition-all">Delete Comment</button>
          <button onClick={handleCancelComment} className="w-48 hover:bg-color-accent transition-all">Cancel</button>
        </div>
      )}
    </div>
  );
};
export default CommentResponse;
