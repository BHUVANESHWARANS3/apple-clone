import small from "../assets/Images/tradephone.jpg";
import Button from "./Button";
import { FaApple } from "react-icons/fa";
function Trade() {
    return (
        <div style={{ backgroundImage: `url(${small})` }} className="font-Roboto h-[700px] bg-cover bg-center pb-4  flex flex-col items-center justify-between">
            <div className="flex flex-col items-center gap-2 md:gap-5 mt-5">
               <h1 className="font-extrabold text-5xl flex -translate-x-5"><FaApple/>Trade In</h1>
                <p className="text-xl md:text-3xl">Upgrade and save. It's that easy.</p>
                <div className="flex gap-2 justify-center items-center">
                    <Button desc="Get your estimate" issue="!first"></Button>
                </div>
            </div>
        </div>
    )
}
export default Trade;