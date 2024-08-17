import Link from "next/link";
import InputSearch from "./InputSearch";
import UserActionButton from "./UserActionButton";
import Back from "./Back";
import ListAnime from "./ListAnime";
import ReleaseSchedule from "./ReleaseSchedule";
import GenreList from "./GenreList";
import FanPage from "./FanPage";
import OnGoingAnime from "./OnGoingAnime";
import Image from "next/image";
import { authUserSession } from "@/libs/auth-libs";

const Navbar = async () => {
  const dataUser = await authUserSession();
  // const mapUser = dataUser.user
  // console.log(dataUser)

  return (
    <div>
      {/* mt-8 mb-10*/}
      <header className="bg-color-dark flex justify-center items-center p-3 h-28">
        {dataUser ? (
          <Link href="/users/dashboard" className="absolute left-8 top-6">
            <Image
              className="picture"
              src={dataUser.user.image}
              alt="..."
              width={350}
              height={350}
            />
          </Link>
        ) : null}

        <Link
          href="/"
          className="absolute rounded text-color-accent font-bold text-2xl"
        >
          RAM<span className="text-color-primary">ANIMELIST</span>
        </Link>
        <UserActionButton />
      </header>

      <nav className="relative pl-4 mb-4 bg-color-dark flex items-center md:flex-row flex-col">
        <Back />
        <ListAnime />
        <OnGoingAnime />
        <ReleaseSchedule />
        <GenreList />
        <FanPage />
        <InputSearch />
      </nav>
      {/* <div className="bg-color-accent w-full h-2 mb-4"></div> */}
    </div>
  );
};
export default Navbar;
