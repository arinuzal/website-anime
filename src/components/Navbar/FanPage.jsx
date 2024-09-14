import Link from "next/link";

const FanPage = () => {
  return (
    <div className="page font-bold text-lg text-color-primary bg-color-dark px-6 py-3 hover:bg-color-accent transition-all">
      <Link 
      href="https://discord.gg/eY4dQ8ztKj" 
      target="_blank"
      rel="noopener noreferrer">FANPAGE</Link>
    </div>
  );
};
export default FanPage;
