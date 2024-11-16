import Header from "@/components/Dashboard/Header";
import { authUserSession } from "@/libs/auth-libs";
import prisma from "@/libs/prisma";
import Link from "next/link";

// Fetching the user comments and applying ISR
export async function generateStaticParams() {
  // Optionally pre-render comments for popular users or fetch dynamically
  return [];
}

export default async function Page() {
  try {
    // Fetch user session
    const user = await authUserSession();
    
    if (!user) {
      return <p>Please login to see your comments.</p>;
    }

    // Fetch user comments from the database using prisma
    const comments = await prisma.comment.findMany({
      where: { user_email: user.user.email },
      next: { revalidate: 60 },  // Revalidate every 60 seconds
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
  } catch (error) {
    console.error(error);
    return <p>Error fetching data...</p>;
  }
}