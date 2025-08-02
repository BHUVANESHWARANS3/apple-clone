import Button from "./Button";
import iphone from "../assets/Images/iphone.jpg";
import Lineargradient from "./Lineargradient";
function Hero() {
    return (
        <section className="h-[680px] md:h-[730px]">
            <section className="relative font-Roboto flex flex-col gap-3 justify-center mt-3 h-[500px] md:h-fit items-center"
                style={{ backgroundImage: `url(${iphone})` }}
            >
                <h1 className="font-bold text-7xl md:mt-14">iPhone</h1>
                <p className="font-normal text-3xl md:text-4xl tracking-wide">Meet the iPhone 16 family.</p>
                <div className="flex gap-3">
                    <Button desc="Learn more" issue="!first" />
                    <Button desc="Shop iPhone" issue="first" />
                </div>

                <Lineargradient />

                <img src={iphone} className="hidden md:block object-fill h-[800px] w-full overflow-hidden md:object-cover  md:w-full md:h-[700px] absolute top-2 md:top-5 -z-20 "></img>
                <div className="md:hidden  absolute top-[350px] -z-30">
                    <img src={iphone} className="h-80 object-cover"></img>
                </div>
            </section>
        </section>

    )
}
export default Hero;