import { authUserSession } from "@/libs/auth-libs";
import prisma from "@/libs/prisma";

const CommentBox = async ({ anime_mal_id }) => {
    const comments = await prisma.comment.findMany({ where: { anime_mal_id } });
    const user = await authUserSession();
    console.log(user);
   
  return (
    <div className="grid md:grid-cols-4 grid-cols-2 gap-4">
      {comments.map((comment) => {
        return (
          <div key={comment.id} className="border-2 border-color-accent rounded p-2">
            <div className="flex items-center gap-2">
              <img className="picture-comment" src={user.user.image}></img>
              <p className="text-lg text-color-primary font-bold ml-2">
                {comment.username}
              </p>
            </div>
            <p className="text-md text-color-primary ml-2 mt-2">{comment.comment}</p>
          </div>
        );
      })}
    </div>
  );
};
export default CommentBox;
