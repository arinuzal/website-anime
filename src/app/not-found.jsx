"use client"

import { FileSearch } from "@phosphor-icons/react"
import { useRouter } from "next/navigation"

const Page = () => {
    const router = useRouter()

    return (
        <div className="flex justify-center items-center min-h-screen gap-2 flex-col">
            <FileSearch size={45} className="text-color-accent"/>
            <h3 className="text-color-accent text-3xl font-bold">404 NOT FOUND</h3>
            <button onClick={() => router.back()} className="text-xl text-color-primary hover:text-color-accent transition-all underline">BACK</button>
        </div>
    )
}
export default Page