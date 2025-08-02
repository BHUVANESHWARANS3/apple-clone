import small from "../assets/Images/iwatch.jpg";
import Button from "./Button";
import Lineargradient from "./Lineargradient";
import { FaApple } from "react-icons/fa";
function Iwatch() {
    return (
        <div style={{ backgroundImage: `url(${small})` }} className="h-[700px] bg-cover bg-top pb-4 text-black flex flex-col items-center justify-between">
            <div className="flex flex-col items-center justify-center gap-2  mt-2">
                <h1 className="font-extrabold text-5xl flex -translate-x-5"><FaApple/>Watch</h1>
                <p className="font-medium text-xl tracking-widest">SERIES 10</p>
                <p className="text-xl md:text-3xl font-normal">Thinstant classic</p>
                <div className="flex gap-2 justify-center items-center">
                    <Button desc="Learn more" issue="!first"></Button>
                    <Button desc="Buy" issue="first"></Button>
                </div>
            </div>
            <Lineargradient />
        </div>
    )
}
export default Iwatch;