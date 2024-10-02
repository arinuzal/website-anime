"use client";

import { DotsThreeCircle, ThumbsDown, ThumbsUp } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const CommentResponse = ({
  username,
  comment,
  anime_title,
  anime_mal_id,
  user_email,
  commentId,
  createComment,
}) => {
  const [showOptions, setShowOptions] = useState(false);
  const [showComment, setShowComment] = useState(false);
  const [isCreated, setIsCreated] = useState(false);
  const [isComment, setIsComment] = useState(createComment);
  const [replyComment, setReplyComment] = useState("");
  const [thumbs, setThumbs] = useState({
    thumbsUp: 0,
    thumbsDown: 0,
  });

  console.log(createComment)
  const handleThumbs = (thumbs) => {
    setThumbs((prevCounts) => ({
      ...prevCounts,
      [thumbs]:
        prevCounts[thumbs] < 1
          ? prevCounts[thumbs] + 1
          : prevCounts[thumbs] - 1,
    }));
  };

  const handleCommentOptions = () => {
    setShowOptions((prev) => !prev);
  };

  const handleCommentReply = () => {
    setShowComment((prev) => !prev);
  };

  const handleDeleteComment = async () => {
    // setIsComment((prev) => ! prev);

    const data = {
      username,
      comment,
      replyComment,
      anime_title,
      anime_mal_id,
      user_email,
      commentId
    };
 
    const response = await fetch("/api/v1/replyComment", {
      method: "DELETE",
      body: JSON.stringify(data),
    });

    const Deletecomment = await response.json();
    if (Deletecomment.isDeleted) {
      setTimeout(function () {
        // setIsCreated(false);
        router.refresh();
      }, 3000);
    }
    setIsComment(!createComment)

      // Menangani hasil dari API
      if ((method === "DELETE" && bookmark.isDeleted)) {
        setIsComment(!isComment);
      } else {
        alert("Error handling bookmark");
      }
  };

  const handleCancelComment = () => {
    setShowOptions(false);
  };

  const router = useRouter();

  const handleInput = (event) => {
    setReplyComment(event.target.value);
  };

  const handlePost = async (event) => {
    event.preventDefault();

    if (replyComment.length <= 3 || replyComment.trim() == "") return;

    setIsCreated(true);
    const data = {
      username,
      comment,
      replyComment,
      anime_title,
      anime_mal_id,
      user_email,
      commentId
    };
    
    // const method = isCreated ? "DELETE" : "POST"
 
    const response = await fetch("/api/v1/replyComment", {
      method: "POST",
      body: JSON.stringify(data),
    });

    const Postcomment = await response.json();
    if (Postcomment.isCreated) {
      setTimeout(function () {
        setIsCreated(false);
        router.refresh();
      }, 3000);

      setReplyComment("");
    }
    return;
  };

  return (
    <div className="">
      <div className="flex relative text-color-primary flex items-center gap-3 pt-6">
        <button
          onClick={() => handleThumbs("thumbsUp")}
          className="flex gap-2 hover:text-color-accent transition-all"
        >
          <ThumbsUp size={26} />
          <h1 className="text-lg font-bold">{thumbs.thumbsUp}</h1>
        </button>
        <button
          onClick={() => handleThumbs("thumbsDown")}
          className="flex gap-2 hover:text-color-accent transition-all"
        >
          <ThumbsDown size={26} />
          <h1 className="text-lg font-bold">{thumbs.thumbsDown}</h1>
        </button>

        <button
          onClick={handleCommentReply}
          className="hover:text-color-accent transition-all font-bold text-lg"
        >
          Balas
        </button>

        <button
          onClick={handleCommentOptions}
          className="hover:text-color-accent transition-all"
        >
          <DotsThreeCircle size={30} />
        </button>

        {showOptions && (
          <div className="absolute left-52 rounded bg-color-secondary text-color-primary text-md">
            <button
              onClick={handleDeleteComment}
              className="w-48 hover:bg-color-accent transition-all"
            >
              Delete Comment
            </button>
            <button
              onClick={handleCancelComment}
              className="w-48 hover:bg-color-accent transition-all"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
      {isCreated && (
        <p className="text-xl text-color-primary">
          Post success, wait a minute...
        </p>
      )}
      {showComment && (
        <div className="mt-6 w-72 h-32 relative">
          <textarea
            onChange={handleInput}
            className="h-full w-full bg-color-secondary rounded text-color-primary text-xl px-2"
            value={replyComment}
          />
          <div className="absolute bottom-0 right-0">
            <button
              onClick={handlePost}
              className="text-color-primary bg-color-tersier p-2 rounded hover:bg-color-accent transition-all"
            >
              Post Comment
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default CommentResponse;
