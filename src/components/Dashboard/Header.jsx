"use client";

import { ArrowCircleLeft } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";

const Header = ({ title }) => {
    const router = useRouter()

    const handleBack = (event) => {
     event.preventDefault()
     router.back()
    }
    
  return (
    <div className="flex justify-between mt-6 mb-6">
      <h3 className="text-2xl font-bold text-color-primary">{title}</h3>
      <button className="text-color-primary hover:text-color-accent transition-all" onClick={handleBack}>
        <ArrowCircleLeft size={32} />
      </button>
    </div>
  );
};
export default Header;
