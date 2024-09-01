import Link from "next/link";
import InputSearch from "./InputSearch";
import UserActionButton from "./UserActionButton";
import Back from "./Back";
import ListAnime from "./ListAnime";
import FanPage from "./FanPage";
import Image from "next/image";
import { authUserSession } from "@/libs/auth-libs";
import UpComingAnime from "./UpcomingAnime";
import SeasonalAnime from "./SeasonalAnime";
import OnGoingAnime from "./OnGoingAnime";

const Navbar = async () => {
  const dataUser = await authUserSession();

  return (
    <div>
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
        <UpComingAnime />
        <OnGoingAnime />
        <SeasonalAnime />
        <FanPage />
        <InputSearch />
      </nav>
    </div>
  );
};
export default Navbar;
