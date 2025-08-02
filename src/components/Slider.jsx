import one from "../assets/Images/slider_one.jpg";
function Slider() {
    return (
        <section className="h-fit p-3">
            <div className="container mx-auto  w-11/12">
                <div className="relative h-[610px] ">
                    
                    <div className="px-10 flex items-end absolute top-0 w-full justify-start md:w-full bg-center h-[610px]" style={{ backgroundImage: `url(${one})`, backgroundSize: "100% 610px" }}>
                        <div className="flex mt-2 mb-3 items-start md:items-center justify-start  flex-col md:flex-row gap-3">
                            <button className="p-2 md:p-6 rounded-full  bg-white md:text-2xl">Stream Now</button>
                            <p className="text-white text-xl md:text-3xl font-bold">Action. It's only a legend until you discover it.</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex justify-center mt-3 gap-2">
                <div className="border bg-black w-2 h-2 border-black rounded-full"></div>
                <div className="border  w-2 h-2 border-black rounded-full"></div>
                <div className="border  w-2 h-2 border-black rounded-full"></div>
                <div className="border  w-2 h-2 border-black rounded-full"></div>
                <div className="border  w-2 h-2 border-black rounded-full"></div>
                <div className="border  w-2 h-2 border-black rounded-full"></div>

            </div>
        </section>
    )
}
export default Slider;