import { getAnimeResponse } from "@/libs/api-libs";
import VideoPlayer from "@/components/Utilities/VideoPlayer";
import Image from "next/image";
import BookmarkButton from "@/components/AnimeList/BookmarkButton";
import { authUserSession } from "@/libs/auth-libs";
import prisma from "@/libs/prisma";
import CommentInput from "@/components/AnimeList/CommentInput";
import CommentBox from "@/components/AnimeList/CommentBox";
import InfoAnime from "@/components/AnimeList/InfoAnime";

export async function generateStaticParams() {
  // Optionally pre-render popular anime IDs
  return [];
}

export default async function page({ params }) {
  const { id } = params;

  try {
    // Fetch anime data with ISR enabled
    const res = await fetch(`https://api.jikan.moe/v4/anime/${id}`, {
      next: { revalidate: 60 }, // Revalidate every 60 seconds
    });
    const anime = await res.json();

    // Fetch user session
    const session = await authUserSession();
    const user = session?.user || null;

    // Fetch bookmark data if user is logged in
    let bookmark = null;
    if (user) {
      bookmark = await prisma.bookmark.findFirst({
        where: { user_email: user.email, anime_mal_id: id },
      });
    }

    return (
      <div>
        <div className="relative pt-4 pb-4 px-4">
          <div className="text-color-primary flex justify-between items-center">
            <h3 className="text-2xl text-color-primary">
              {anime.data.title} - {anime.data.year}
            </h3>
          </div>
          {user && (
            <BookmarkButton
              anime_image={anime.data.images.webp.image_url}
              anime_title={anime.data.title}
              anime_mal_id={id}
              user_email={user.email}
              createBookmark={bookmark}
            />
          )}
        </div>

        <div className="sm:pb-0 pb-4 sm:pt-0 pt-4 flex items-center">
          <div className="gap-2 pt-4 pb-2 px-4 flex text-color-primary rounded border border-color-secondary lg:w-5/6 w-full">
            <div className="flex-col flex sm:w-56 w-96 justify-center items-center border-r rounded gap-2">
              <h3 className="bg-color-accent text-color-dark font-bold rounded px-3">
                SCORE
              </h3>
              {anime.data.score && <p className="text-3xl">{anime.data.score}</p>}
              {anime.data.scored_by ? (
                <p className="sm:text-lg text-xs">
                  {anime.data.scored_by} users
                </p>
              ) : (
                <p className="lg:text-xl text-base">Unknown</p>
              )}
            </div>

            <div className="sm:gap-3 gap-3 sm:pl-0 pl-3 flex pl-34 lg:overflow-x-hidden overflow-x-auto">
              <div className="w-40 flex flex-col justify-center items-center gap-2">
                <h3 className="bg-color-accent text-color-dark font-bold rounded px-3">
                  RANKED
                </h3>
                {anime.data.rank ? (
                  <p className="lg:text-xl text-base">#{anime.data.rank}</p>
                ) : (
                  <p className="lg:text-xl text-base">Unknown</p>
                )}
              </div>
              <div className="w-40 flex flex-col justify-center items-center gap-2">
                <h3 className="bg-color-accent text-color-dark font-bold rounded px-3">
                  POPULARITY
                </h3>
                {anime.data.popularity ? (
                  <p className="lg:text-xl text-base">
                    #{anime.data.popularity}
                  </p>
                ) : (
                  <p className="lg:text-xl text-base">Unknown</p>
                )}
              </div>
              <div className="w-40 flex flex-col justify-center items-center gap-2">
                <h3 className="bg-color-accent text-color-dark font-bold rounded px-3">
                  MEMBERS
                </h3>
                {anime.data.members ? (
                  <p className="lg:text-xl text-base">{anime.data.members}</p>
                ) : (
                  <p className="lg:text-xl text-base">Unknown</p>
                )}
              </div>
              <div className="w-36 flex flex-col justify-center items-center gap-2">
                <h3 className="bg-color-accent text-color-dark font-bold rounded px-3">
                  EPISODE
                </h3>
                {anime.data.episodes ? (
                  <p className="lg:text-xl text-base">{anime.data.episodes}</p>
                ) : (
                  <p className="lg:text-xl text-base">Unknown</p>
                )}
              </div>
              <div className="w-36 flex flex-col justify-center items-center gap-2">
                <h3 className="bg-color-accent text-color-dark font-bold rounded px-3">
                  DURATION
                </h3>
                {anime.data.duration ? (
                  <p className="lg:text-xl text-base">{anime.data.duration}</p>
                ) : (
                  <p className="text-color-primary">Unknown</p>
                )}
              </div>
            </div>
          </div>
          <div>
            <VideoPlayer youtubeId={anime.data.trailer.youtube_id} />
          </div>
        </div>
        <div className="w-full">
          <div className="pt-6 px-4 flex md:flex-nowrap flex-wrap gap-3 text-color-primary">
            <Image
              src={anime.data.images.webp.image_url}
              alt={anime.data.images.jpg.image_url}
              width={350}
              height={350}
              className="rounded object-contain w-full h-72"
            />
            <InfoAnime dataAnime={anime.data} />
          </div>

          <p className="pt-4 px-4 text-color-primary text-justify text-xl">
            {anime.data.synopsis}
          </p>
        </div>

        {!user && (
          <div className="btn-default rounded w-3/12 mt-4 ml-4">
            <p className="text-xl text-color-primary  text-center">
              Please login first to comment!
            </p>
          </div>
        )}
        <div className="flex justify-center items-center">
          <div className="w-3/4">
            {user && (
              <CommentInput
                username={user?.name}
                anime_title={anime.data.title}
                anime_mal_id={id}
                user_email={user?.email}
              />
            )}
            {user && (
              <CommentBox
                username={user?.name}
                anime_title={anime.data.title}
                anime_mal_id={id}
                user_email={user?.email}
              />
            )}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error(error);
    return <p>Error fetching data...</p>;
  }
};