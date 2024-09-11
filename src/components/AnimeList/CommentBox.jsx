import { authUserSession } from "@/libs/auth-libs";
import prisma from "@/libs/prisma";

const CommentBox = async ({ anime_mal_id }) => {
  const dataUser = await prisma.comment.findMany({ where: { anime_mal_id } });
  const session = await authUserSession();
  const user = session?.user;

  return (
    <div className="grid md:grid-cols-4 grid-cols-2 gap-4 pt-6">
      {dataUser.map((data) => {
        return (
          <div
            key={data.id}
            className="border-2 border-color-accent rounded p-2"
          >
            <div className="flex items-center gap-2">
              <img className="imageComment" src={user?.image}></img>
              <p className="text-lg text-color-primary font-bold ml-2">
                {data.username}
              </p>
            </div>
            <p className="text-md text-color-primary ml-2 mt-2">
              {data.comment}
            </p>
          </div>
        );
      })}
    </div>
  );
};
export default CommentBox;
