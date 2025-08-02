import Button from "./Button";
import laptophero from "../assets/Images/laptophero.jpg";
import Lineargradient from "./Lineargradient";
function Section() {
    return (

            <section>
            <section className="font-Roboto flex flex-col justify-centeritems-center  ">

                <div className="flex flex-col justify-between items-center h-[750px] bg-cover bg-center " style={{ backgroundImage: `url(${laptophero})`}}>
                    <div className="flex flex-col  justify-center  gap-3 items-center  w-full ">
                        <h1 className="font-bold text-5xl md:text-7xl mt-14 ">MacBook Air</h1>
                      <p className="font-normal text-2xl md:text-4xl tracking-normal">Sky blue colour.</p>
                       <p className="font-normal text-2xl md:text-4xl tracking-nomral">Sky high performance with M4</p>
                        <div className="flex gap-3">
                            <Button desc="Learn more" issue="!first" />
                            <Button desc="Buy" issue="first" />
                        </div>
                    </div>
                    <div className="-translate-y-3/4" >
                        <Lineargradient />
                    </div>
                </div>
        </section>
        </section>
    )
}
export default Section;