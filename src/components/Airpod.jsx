import small from "../assets/Images/airpod.jpg";
import Button from "./Button";
function Airpod() {
    return (
        <div style={{ backgroundImage: `url(${small})` }} className="h-[700px] bg-cover bg-center pb-4 text-white flex flex-col items-center justify-end font-Roboto">
            <div className="flex flex-col items-center justify-center gap-2 md:gap-5 mt-5">
                <h1 className="font-extrabold text-5xl">Airpods 4</h1>
                <p className="text-xl md:text-2xl font-medium tracking-wider">Iconic. Now supersonic.</p>
                <p className="text-xl md:text-2xl font-medium tracking-wide">Available with Active Noise Cancellation.</p>
                <div className="flex gap-2 justify-center items-center">
                    <Button desc="Learn more" issue="!first"></Button>
                    <Button desc="Buy" issue="first"></Button>
                </div>
            </div>
        </div>
    )
}
export default Airpod;