import small from "../assets/Images/macbook.jpg";
import Button from "./Button";
import Lineargradient from "./Lineargradient";
function Macbook() {
    return (
        <div style={{ backgroundImage: `url(${small})` }} className="font-Roboto h-[700px] bg-cover bg-center pb-4 text-white flex flex-col items-center justify-between">
            <div className="flex flex-col items-center gap-2 md:gap-5 mt-5">
                <h1 className="font-extrabold text-5xl">MacBook Pro</h1>
                <p className="text-xl md:text-3xl font-normal">A work of smart.</p>
                <div className="flex gap-2 justify-center items-center">
                    <Button desc="Learn more" issue="!first"></Button>
                    <Button desc="Buy" issue="first"></Button>
                </div>
            </div>
            <Lineargradient />
        </div>
    )
}
export default Macbook;