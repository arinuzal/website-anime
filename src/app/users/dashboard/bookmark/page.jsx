import Header from "@/components/Dashboard/Header";
import Image from "next/image";
import Link from "next/link";
import { authUserSession } from "@/libs/auth-libs";
import prisma from "@/libs/prisma";

export async function generateStaticParams() {
  // Optionally pre-render bookmarks for popular users or fetch dynamically
  return [];
}

export default async function Page({ params }) {
  const { id } = params; // Ensure that the ID is passed in the params

  try {
    // Fetch user session
    const user = await authUserSession();
    
    if (!user) {
      return <p>Please login to see your bookmarks.</p>;
    }

    // Fetch the bookmarks from the database using prisma
    const bookmark = await prisma.bookmark.findMany({
      where: { user_email: user.email },
      next: { revalidate: 60 },  // Revalidate every 60 seconds
    });

    return (
      <section className="m-10">
        <Header title="Bookmark" />
        <div className="grid xl:grid-cols-5 lg:grid-cols-4 md:grid-cols-3 grid-cols-2 gap-8">
          {bookmark.map((book, index) => {
            return (
              <Link
                key={index}
                href={`/anime/${book.anime_mal_id}`}
                className="relative w-full hover:scale-105 transition-all"
              >
                <Image
                  src={book.anime_image}
                  alt="..."
                  width={350}
                  height={350}
                  className="imageAnime"
                />
                <div className="absolute flex justify-center items-center bottom-0 w-full bg-color-dark bg-opacity-80 h-16">
                  <h5 className="text-color-primary text-xl text-center">
                    {book.anime_title}
                  </h5>
                </div>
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