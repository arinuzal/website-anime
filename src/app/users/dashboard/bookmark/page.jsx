import Header from "@/components/Dashboard/Header";
import Image from "next/image";
import Link from "next/link";
import { authUserSession } from "@/libs/auth-libs";
import prisma from "@/libs/prisma";

const Page = async ({ id }) => {
  const user = await authUserSession();
  const bookmark = await prisma.bookmark.findMany({
    where: { user_email: user?.email, anime_mal_id: id },
  });

  return (
    <section className="mt-8 px-10">
      <Header title="Bookmark" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4">
        {bookmark.map((book, index) => {
          return (        
            <Link key={index} href={`/anime/${book.anime_mal_id}`} className="relative w-64 hover:scale-105 transition-all">
              <Image
                src={book.anime_image}
                alt="..." 
                width={350}
                height={350}
                className=""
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
};
export default Page;
