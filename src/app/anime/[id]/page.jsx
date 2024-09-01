import { getAnimeResponse } from "@/libs/api-libs";
import VideoPlayer from "@/components/Utilities/VideoPlayer";
import Image from "next/image";
import BookmarkButton from "@/components/AnimeList/BookmarkButton";
import { authUserSession } from "@/libs/auth-libs";
import prisma from "@/libs/prisma";
import CommentInput from "@/components/AnimeList/CommentInput";
import CommentBox from "@/components/AnimeList/CommentBox";

const Page = async ({ params: { id } }) => {
  const anime = await getAnimeResponse(`anime/${id}`);
  const user = await authUserSession();
  const bookmark = await prisma.bookmark.findFirst({
    where: { user_email: user?.email, anime_mal_id: id },
  });
  const producersString = anime.data.producers
    .map((producersAnime) => producersAnime.name)
    .join(", ");
  const studiosString = anime.data.studios
    .map((studiosAnime) => studiosAnime.name)
    .join(", ");
  const genresString = anime.data.genres
    .map((genresAnime) => genresAnime.name)
    .join(", ");
  console.log(anime);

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
            user_email={user.user?.email}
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
              <p className="sm:text-lg text-xs">{anime.data.scored_by} users</p>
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
                <p className="lg:text-xl text-base">#{anime.data.popularity}</p>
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
        <div className="pt-4 px-4 flex md:flex-nowrap flex-wrap gap-3 text-color-primary">
          <Image
            src={anime.data.images.webp.image_url}
            alt={anime.data.images.jpg.image_url}
            width={350}
            height={350}
            className="image-id rounded object-contain"
          />

          <div className="anime-info">
            <div className="info-item">
              <span className="label">Title</span>
              <span className="value">:{anime.data.title_english}</span>
            </div>

            <div className="info-item">
              <span className="label">Japanese</span>
              <span className="value">:{anime.data.title_japanese}</span>
            </div>
            <div className="info-item">
              <span className="label">Type</span>
              <span className="value">:{anime.data.type}</span>
            </div>
            <div className="info-item">
              <span className="label">Source</span>
              <span className="value">:{anime.data.source}</span>
            </div>
            <div className="info-item">
              <span className="label">Producers</span>
              <span className="value">:{producersString}</span>
            </div>
            <div className="info-item">
              <span className="label">Status</span>
              <span className="value">:{anime.data.status}</span>
            </div>
            <div className="info-item">
              <span className="label">Aired</span>
              <span className="value">:{anime.data.aired.string}</span>
            </div>
            <div className="info-item">
              <span className="label">Season</span>
              <span className="value">:{anime.data.season}</span>
            </div>
            <div className="info-item">
              <span className="label">Studio</span>
              <span className="value">:{studiosString}</span>
            </div>
            <div className="info-item">
              <span className="label">Genre</span>
              <span className="value">:{genresString}</span>
            </div>
          </div>
        </div>

        <p className="pt-4 px-4 text-color-primary text-justify text-xl">
          {anime.data.synopsis}
        </p>
      </div>
      <p className="text-2xl text-color-primary font-bold mt-4 ml-4">
        Comment :
      </p>
      {!user && (
        <div className="btn-default rounded w-3/12 mt-4 ml-4">
          <p className="text-xl text-color-primary  text-center">
            Please login first to comment !
          </p>
        </div>
      )}
      <div className="p-4">
        {user && <CommentBox anime_mal_id={id} />}
        {user && (
          <CommentInput
            username={user.user?.name}
            anime_title={anime.data.title}
            anime_mal_id={id}
            user_email={user.user?.email}
          />
        )}
      </div>
    </div>
  );
};
export default Page;
