import { authUserSession } from "@/libs/auth-libs";
import prisma from "@/libs/prisma";
// import CommentResponse from "./CommentResponse";
import NestedReplyComment from "./NestedReplyComment";

export const ReplyComment = async ({ anime_mal_id, comment, id }) => {
  const dataUser = await prisma.replyComment.findMany({
    where: { anime_mal_id, comment, id },
  });
  const session = await authUserSession();
  const user = session?.user;
  console.log(dataUser)

  return (
    <div>
      {dataUser.map((data) => {
          return (
            <div
            >
              {/* <div className="relative flex items-center gap-2">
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
                  <CommentResponse />  
                </div>
              </div> */}
              <NestedReplyComment replyComment={data.replyComment} />             
            </div>
          );
        })}
    </div>
  );
};
export default ReplyComment;
