import Link from "next/link";
import InputSearch from "./InputSearch";
import UserActionButton from "./UserActionButton";
import UserProfile from "./UserProfile";
import NavbarComponents from "./NavbarComponents";

const Navbar = () => {
  return (
    <div>
      <header className="flex-wrap bg-color-dark flex justify-center items-center lg:h-28 h-44 w-full">
        <UserProfile />
        <Link
          href="/"
          className="absolute lg:top-auto top-9 text-center rounded text-color-accent font-bold text-2xl"
        >
          RAM<span className="text-color-primary">ANIMELIST</span>
        </Link>
        <UserActionButton />
      </header>

      <nav className="text-color-primary relative xl:pl-4 pl-0 mb-4 gap-2 flex items-center xl:flex-row flex-col font-bold text-md">
        <NavbarComponents />
        <InputSearch />
      </nav>
    </div>
  );
};
export default Navbar;
