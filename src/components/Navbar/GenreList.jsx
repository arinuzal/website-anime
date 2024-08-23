import Link from "next/link";

const GenreList = () => {
  return (
    <div className="font-bold text-lg text-color-primary bg-color-dark px-6 py-3 hover:bg-color-accent transition-all">
      <Link href="/navbar/genre">GENRE LIST</Link>
    </div>
  );
};
export default GenreList;
