import Link from "next/link"

const Header = ({title, linkHref, linkTitle}) => {
    return (
    <div className="flex justify-between items-center p-2 pt-10 px-6">
        <div className="bg-linear-gradient rounded w-full">
           <h1 className="ml-2 text-2xl font-bold text-color-primary">{title}</h1>
        </div>
        {
            linkHref && linkTitle 
            ?  
            <Link href={linkHref} 
                className="absolute right-8 md:text-xl text-md underline hover:text-color-dark transition-all text-color-primary">
                {linkTitle}
            </Link>    
            :
            null
        }
    </div>
    )
} 
export default Header


