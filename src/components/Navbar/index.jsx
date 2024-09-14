import Link from "next/link";
import InputSearch from "./InputSearch";
import UserActionButton from "./UserActionButton";
import Home from "./Home";
import FanPage from "./FanPage";
import Image from "next/image";
import { authUserSession } from "@/libs/auth-libs";
import UpComingAnime from "./UpcomingAnime";
import SeasonalAnime from "./SeasonalAnime";
import OnGoingAnime from "./OnGoingAnime";
import Anime from "./Anime";

const Navbar = async () => {
  const session = await authUserSession();
  const user = session?.user;
  
  return (
    <div>
      <header className="flex-wrap bg-color-dark flex justify-center items-center lg:h-28 h-44">
        {user && (
          <Link href="/users/dashboard" className="absolute left-8 lg:pt-0 pt-20">
            <Image
              className="imageNavbar"
              src={user?.image}
              alt="..."
              width={350}
              height={350}
            />
          </Link>
        )}

        <Link
          href="/"
          className="absolute lg:top-auto top-9 text-center rounded text-color-accent font-bold text-2xl"
        >
          RAM<span className="text-color-primary">ANIMELIST</span>
        </Link>
        <UserActionButton />
      </header>

      <nav className="relative xl:pl-4 pl-0 mb-4 bg-color-dark flex items-center xl:flex-row flex-col">
        <Home />
        <Anime />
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
