"use client";

import { DotsThreeCircle, ThumbsDown, ThumbsUp } from "@phosphor-icons/react";
import { useState } from "react";

const CommentResponse = () => {
  const [showOptions, setShowOptions] = useState(false);

  const handleCommentResponse = () => {
    setShowOptions((prev) => !prev);
  };

  return (
    <div className="text-color-primary flex items-center gap-3 pt-2">
      <button className="flex gap-2 hover:text-color-accent transition-all">
        <ThumbsUp size={26} />
        <h1 className="text-lg font-bold">0</h1>
      </button>
      <button className="flex gap-2 hover:text-color-accent transition-all">
        <ThumbsDown size={26} />
        <h1 className="text-lg font-bold">0</h1>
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
        <div className="text-color-primary text-lg">
          <button className="w-48 hover:bg-color-accent transition-all">Delete Comment</button>
          <button className="w-48 hover:bg-color-accent transition-all">Cancel</button>
        </div>
      )}
    </div>
  );
};
export default CommentResponse;
