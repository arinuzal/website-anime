"use client";

import { MagnifyingGlass } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { useRef } from "react";

const InputSearch = () => {
  const searchRef = useRef();
  const router = useRouter();

  const handleSearch = (event) => {
    const keyword = searchRef.current.value;
    
    if (!keyword || keyword.trim() == "") return 

      if (event.key === "Enter" || event.type === "click") {
        event.preventDefault();
        searchRef.current.value = null
        router.push(`/search/${keyword}`);
      }
     
  };
  
  return (
    <div className="relative w-56 xl:ml-5 bg-color-accent p-1 rounded xl:mt-0 mt-4">
      <input
        placeholder="Search anime..."
        onKeyDown={handleSearch}
        className="w-full pl-3 p-2 rounded bg-color-dark text-color-primary"
        ref={searchRef}
      />

      <button className="absolute top-3 end-1 pr-2 text-color-primary" onClick={handleSearch}>
        <MagnifyingGlass size={25} />
      </button>
    </div>
  );
};
export default InputSearch;
