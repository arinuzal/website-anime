import Header from "@/components/Dashboard/Header";
import { authUserSession } from "@/libs/auth-libs";
import prisma from "@/libs/prisma";
import Link from "next/link";

export const maxDuration = 300

const Page = async () => {
  const user = await authUserSession();
  const comments = await prisma.comment.findMany({
    where: { user_email: user.user.email },
  });

  return (
    <section className="m-10">
      <Header title="Comment" />
      <div className="grid grid-cols-1 gap-4 py-2">
        {comments.map((comment) => {
          return (
            <Link
              href={`/anime/${comment.anime_mal_id}`}
              key={comment.id}
              className="bg-color-secondary p-2"
            >
              <p className="text-lg text-color-primary font-bold">
                {comment.anime_title}
              </p>
              <p className="italic text-color-primary">{comment.comment}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
};
export default Page;
