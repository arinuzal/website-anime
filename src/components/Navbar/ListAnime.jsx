import Link from "next/link";

const ListAnime= () => {
  return (
    <div className="font-bold text-lg text-color-primary bg-color-dark px-6 py-3 hover:bg-color-accent transition-all">
      <Link href="/navbar/animelist">ANIME LIST</Link>
    </div>
  );
};
export default ListAnime;
