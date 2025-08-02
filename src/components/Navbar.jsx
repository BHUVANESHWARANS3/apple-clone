import { FaApple,FaBars,FaSearch } from "react-icons/fa";
import { BiShoppingBag } from "react-icons/bi";
function Navbar(){
    const listitems = ["Store","Mac","iPad","iPhone","Watch","AirPods","TV & Home","Entertainment","Accessories","Support"]
    return (
        <nav className="sticky top-0 w-full py-4 z-20 shadow-sm px-1 backdrop-blur-3xl bg-gray-100 font-Roboto">
            <ul className="flex xl:justify-center justify-between items-center lg:space-x-8  cursor-pointer overflow-x-visible">
                <FaApple className="text-3xl"/>
                {
                    listitems.map((item)=> (
                        <li className="hidden xl:block  text-xl text-gray-700 hover:text-gray-900 font-normal">{item}</li>
                    ))
                }
            <li>
                <div className="flex space-x-6 items-center justify-center text-2xl">
                    <FaSearch className=" text-gray-800 font-thin text-[18px]"/>
                    <BiShoppingBag/>
                    <FaBars className="xl:hidden"/>
                </div>
            </li>
            </ul>
        </nav>
    )
}
export default Navbar;

