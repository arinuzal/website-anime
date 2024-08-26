import { getAnimeResponse } from "@/libs/api-libs";


const Page = async () => {
  const anime = await getAnimeResponse("anime");
  console.log(anime);

  return (
    <div className="text-color-primary">
      {anime.data.map((fullAnime) => {
        return (
            <div>
                <h3>{fullAnime.title}</h3>
            </div>
        )
      })}
    </div>
  );
};
export default Page;
