import small from "../assets/Images/ipadsmall.jpg";
import Button from "./Button";
import Lineargradient from "./Lineargradient";
function IPad() {
    return (
        <div style={{ backgroundImage: `url(${small})` }} className="font-Roboto h-[700px] bg-cover bg-center pb-4 text-white flex flex-col items-center justify-between">
            <div className="flex flex-col items-center gap-2 md:gap-5 mt-5">
                <h1 className="font-extrabold text-5xl">iPad Pro</h1>
                <p className="text-xl md:text-3xl font-normal">Unbelievably thin. Incredibly Powerful.</p>
                <div className="flex gap-2 justify-center items-center">
                    <Button desc="Learn more" issue="!first"></Button>
                    <Button desc="Buy" issue="first"></Button>
                </div>
            </div>
            <Lineargradient />
        </div>
    )
}
export default IPad;