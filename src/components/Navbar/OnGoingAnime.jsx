import Link from "next/link";

const OnGoingAnime = () => {
  return (
    <div className="page font-bold text-lg text-color-primary bg-color-dark px-6 py-3 hover:bg-color-accent transition-all">
      <Link href="/navbar/on-going-anime">ON-GOING ANIME</Link>
    </div>
  );
};
export default OnGoingAnime;
