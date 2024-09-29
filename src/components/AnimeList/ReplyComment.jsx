import prisma from "@/libs/prisma";
import { authUserSession } from "@/libs/auth-libs";
import CommentResponse from "./CommentResponse";
import NestedReplyComment from "./NestedReplyComment";

export const ReplyComment = async ({
  username,
  comment,
  anime_title,
  anime_mal_id,
  user_email,
}) => {
  const dataUser = await prisma.replyComment.findMany({
    where: { anime_mal_id, comment },
  });
  const session = await authUserSession();
  const user = session?.user;
  console.log(dataUser);

  return (
    <div className="p-6 w-full">
      {dataUser.map((data) => {
        return (
          <div
            key={data.id}
            className="p-4 border-2 border-color-accent rounded w-3/4"
          >
            <div className="relative flex items-center gap-2">
              <div className="absolute top-1">
                <img className="imageComment rounded" src={user?.image}></img>
              </div>
              <div className="pl-20 break-words w-64">
                <p className="text-lg text-color-primary font-bold ml-2">
                  {data.username}
                </p>
                <p className="text-md text-color-primary ml-2 mt-2">
                  {data.replyComment}
                </p>
                <CommentResponse
                  username={username}
                  comment={comment}
                  anime_title={anime_title}
                  anime_mal_id={anime_mal_id}
                  user_email={user_email}
                  commentId={data.id}
                />
                {/* <ReplyComment /> */}
                {/* <NestedReplyComment replyComment={data.replyComment}/> */}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default ReplyComment;
