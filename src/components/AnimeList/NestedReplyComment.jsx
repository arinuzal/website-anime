import prisma from "@/libs/prisma";
import Nested2ReplyComment from "./Nested2ReplyComment";

export const NestedReplyComment = async ({ anime_mal_id, comment }) => {
  const dataUser = await prisma.replyComment.findMany({
    where: { anime_mal_id, comment },
  });

  return (
    <div className="p-6 w-full">
      {dataUser.map((data) => {
        return (
          <Nested2ReplyComment replyComment={data.replyComment}/>
        );
      })}
    </div>
  );
};
export default NestedReplyComment;
