import { authUserSession } from "@/libs/auth-libs";
import prisma from "@/libs/prisma";
import CommentResponse from "./CommentResponse";
import ReplyComment from "./ReplyComment";
import NestedReplyComment from "./NestedReplyComment";

const CommentBox = async ({
  username,
  anime_title,
  anime_mal_id,
  user_email,
}) => {
  const dataUserComment = await prisma.comment.findMany({
    where: { anime_mal_id },
    include: {
      replies: true,
    },
  });
  const session = await authUserSession();
  const user = session?.user;
  // console.log(dataUserComment)
  return (
    <div className="pt-8">
      <div>
        {dataUserComment.map((data) => {
          return (
            <div
              key={data.id}
              className="p-4 border-2 border-color-accent rounded"
            >
              <div className="relative flex items-center gap-2 w-full">
                <div className="absolute top-1">
                  <img className="imageComment rounded" src={user?.image}></img>
                </div>
                <div className="pl-20 break-words w-full">
                  <p className="text-lg text-color-primary font-bold ml-2">
                    {data.username}
                  </p>
                  <p className="text-md text-color-primary ml-2 mt-2">
                    {data.comment}
                  </p>
                  <CommentResponse
                    username={username}
                    comment={data.comment}
                    anime_title={anime_title}
                    anime_mal_id={anime_mal_id}
                    user_email={user_email}
                    commentId={data.id}
                  />
                  <ReplyComment
                    username={username}
                    comment={data.comment}
                    anime_title={anime_title}
                    anime_mal_id={anime_mal_id}
                    user_email={user_email}
                  />
                  {/* {data.replies.map((reply) => {
                    return (
                      <NestedReplyComment
                      username={username}
                      comment={data.comment}
                      anime_title={anime_title}
                      anime_mal_id={anime_mal_id}
                      user_email={user_email}
                      key={reply.id}
                      replyComment={reply.replyComment}
                      createdAt={reply.createdAt}
                      />
                    )
                  })} */}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default CommentBox;
