import prisma from "@/libs/prisma";
import { authUserSession } from "@/libs/auth-libs";
import CommentResponse from "./CommentResponse";
import timeAgo from "./timeAgo";

export const ReplyComment = async ({
  username,
  comment,
  anime_title,
  anime_mal_id,
  user_email,
  commentId,
  depth = 0,
  maxDepth = 5,
}) => {
  // Ambil semua balasan komentar dari database
  const dataUser = await prisma.replyComment.findMany({
    where: { commentId },
  });

  // Ambil session untuk mengetahui user yang login
  const session = await authUserSession();
  const currentUser = session?.user;

  // console.log(dataUser);

  //Stop Rekursif
  if (depth > maxDepth) return null;

  return (
    <div className="w-full">
      {dataUser.map(async (data) => {
        // Hitung jumlah balasan dari komentar ini
        const replyCount = await prisma.replyComment.count({
          where: { commentId: data.id },
        });

        return (
          <div key={data.id} className=" p-2 w-full">
            <div className="relative flex items-center gap-2">
              <div className="absolute top-1">
                <img
                  className="imageComment rounded"
                  src={data.userImage || currentUser?.image}
                />
              </div>
              <div className="pl-20 break-words w-64 ">
                <p className="text-lg text-color-sky font-bold ml-2">
                  {data.username}
                </p>
                <p className="text-sm text-color-gray font-bold ml-2">
                  {timeAgo(data.createdAt)}
                </p>
                <p className="text-md text-color-primary ml-2 mt-2">
                  {data.replyComment}
                </p>
              </div>
            </div>
            <CommentResponse
              username={username}
              comment={data.replyComment}
              anime_title={anime_title}
              anime_mal_id={anime_mal_id}
              user_email={user_email}
              commentId={data.id}
            />
            <div className="p-2">
              {/* Jika ada balasan, render ReplyComment secara rekursif */}
              {replyCount > 0 && (
                <ReplyComment
                  username={username}
                  comment={data.replyComment}
                  anime_title={anime_title}
                  anime_mal_id={anime_mal_id}
                  user_email={user_email}
                  commentId={data.id}
                  depth={depth + 1}
                  maxDepth={maxDepth}
                />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default ReplyComment;
