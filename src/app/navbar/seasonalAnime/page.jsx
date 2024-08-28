import Header from "@/components/AnimeList/Header";
import { getAnimeResponse } from "@/libs/api-libs";
import Link from "next/link";

const Page = async (seasonsAnime, allSeasons) => {
  const anime = await getAnimeResponse("seasons");
  // anime.data.map((seasonsAnime) => {
  //   const seasonsAnime = seasonsAnime.seasons[i] 
  //   for (let i=0; i < seasonsAnime.seasons.length; i++) {
  //     const allSeasons = seasonsAnime.seasons[i]
  //     console.log(allSeasons);
  //   }
  // })

  return (
  //   <>
  //   <Header title="Seasonal Anime" />
  //   <div className="flex flex-col grid grid-cols-4 gap-4 text-color-primary px-10 py-4  ">
  //     {/* {anime.data.map((seasonsAnime) => { */}
  //       return (
  //         <div className="gap-4 bg-color-tersier">
  //           <div className="flex flex-col">
  //             <h1 className="text-xl text-color-primary bg-color-secondary text-center">
  //               Seosonal {seasonsAnime.year}
  //             </h1>
  //             {allSeasons && (
  //               <Link
  //                 href={`/seasons/${seasonsAnime.year}/${seasonsAnime.seasons[0]}`}
  //                 className="text-color-primary tracking-wide hover:text-color-accent transition-all"
  //               >
  //                 -{allSeasons}
  //               </Link>
  //             )}
  //             {allSeasons && (
  //               <Link
  //                 href={`/seasons/${seasonsAnime.year}/${seasonsAnime.seasons[1]}`}
  //                 className="text-color-primary tracking-wide hover:text-color-accent transition-all"
  //               >
  //                 -{allSeasons}
  //               </Link>
  //             )}
  //             {allSeasons && (
  //               <Link
  //                 href={`/seasons/${seasonsAnime.year}/${seasonsAnime.seasons[2]}`}
  //                 className="text-color-primary tracking-wide hover:text-color-accent transition-all"
  //               >
  //                 -{allSeasons}
  //               </Link>
  //             )}
  //             {allSeasons && (
  //               <Link
  //                 href={`/seasons/${seasonsAnime.year}/${seasonsAnime.seasons[3]}`}
  //                 className="text-color-primary tracking-wide hover:text-color-accent transition-all"
  //               >
  //                 -{allSeasons}
  //               </Link>
  //             )}
  //           </div>
  //         </div>
  //       );
  //     {/* })} */}
  //   </div>
  // </> 

    <>
      <Header title="Seasonal Anime" />
      <div className="flex flex-col grid grid-cols-4 gap-4 text-color-primary px-10 py-4  ">
        {anime.data.map((seasonsAnime) => {
          return (
            <div className="gap-4 bg-color-tersier">
              <div className="flex flex-col">
                <h1 className="text-xl text-color-primary bg-color-secondary text-center">
                  Seosonal {seasonsAnime.year}
                </h1>
                {seasonsAnime.seasons[0] && (
                  <Link
                    href={`/seasons/${seasonsAnime.year}/${seasonsAnime.seasons[0]}`}
                    className="text-color-primary tracking-wide hover:text-color-accent transition-all"
                  >
                    -{seasonsAnime.seasons[0]}
                  </Link>
                )}
                {seasonsAnime.seasons[1] && (
                  <Link
                    href={`/seasons/${seasonsAnime.year}/${seasonsAnime.seasons[1]}`}
                    className="text-color-primary tracking-wide hover:text-color-accent transition-all"
                  >
                    -{seasonsAnime.seasons[1]}
                  </Link>
                )}
                {seasonsAnime.seasons[2] && (
                  <Link
                    href={`/seasons/${seasonsAnime.year}/${seasonsAnime.seasons[2]}`}
                    className="text-color-primary tracking-wide hover:text-color-accent transition-all"
                  >
                    -{seasonsAnime.seasons[2]}
                  </Link>
                )}
                {seasonsAnime.seasons[3] && (
                  <Link
                    href={`/seasons/${seasonsAnime.year}/${seasonsAnime.seasons[3]}`}
                    className="text-color-primary tracking-wide hover:text-color-accent transition-all"
                  >
                    -{seasonsAnime.seasons[3]}
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};
export default Page;
