import Link from "next/link";
import InputSearch from "./InputSearch";
import UserActionButton from "./UserActionButton";
import UserProfile from "./UserProfile";
import NavbarComponents from "./NavbarComponents";

const Navbar = () => {
  return (
    <div className="px-6">
      <header className="flex lg:justify-end justify-center flex-wrap bg-color-dark w-full h-auto lg:h-28 py-6 mb-4 px-4">
        <UserProfile />
        <div className="w-full text-center">
          <Link
            href="/"
            className="text-center rounded text-color-accent font-bold text-xl lg:text-2xl"
          >
            RAM<span className="text-color-primary">ANIMELIST</span>
          </Link>
        </div>
        <div className="flex justify-end items-center">
          <UserActionButton />
        </div>
      </header>

      <nav className="text-color-primary flex flex-wrap gap-4 justify-center items-center xl:pl-4 pl-0 mb-4 font-bold text-md mx-6">
        <NavbarComponents />
        <InputSearch />
      </nav>
    </div>
  );
};

export default Navbar;
