import Link from "next/link";

const Home = () => {
  return ( 
    <div className="page font-bold text-lg text-color-primary bg-color-dark px-6 py-3 hover:bg-color-accent transition-all">
      <Link href="/">HOME</Link>
    </div>
  );
};
export default Home;
