import Header_backgroundImg from "../assets/Images/Header_backgroundImg.jpg";
import smile from "../assets/Images/smile.png"
import laptop from "../assets/Images/laptop.png"
import tab from "../assets/Images/tab.png"
import Button from "./Button";
function Header(){
    return (
        <header className="font-Roboto flex flex-col items-center h-[500px] md:h-[700px]  bg-cover bg-center mt-3" style={{backgroundImage:`url(${Header_backgroundImg})`}}>
            <div className="relative  z-10 bg-[#007AFF] px-6 py-2 md:py-5 md:px-10 mt-10 md:mt-16 rounded-[6vw] md:rounded-[3vw]">
                <p className="text-3xl md:text-5xl font-bold text-white w-fit ">Buy Mac<br></br>or iPad<br></br>for college</p>
                <img src={laptop} className="absolute -top-7 left-3/4 w-20 md:w-36"></img>
                <img src={tab} className="absolute top-6 md:top-16 left-full -z-10 -translate-x-2/3 w-14"></img>
            </div>
            <div className="relative z-10 text-sm md:text-xl bg-[#007AFF] text-white font-bold  py-3 px-6 md:py-3 md:px-10  mt-2 rounded-[6vw] md:rounded-[3vw]"><p>with education savings<span>*</span></p></div>
            <div className="relative z-10 bg-[#007AFF] px-6 py-2 md:py-5 md:px-10 mt-4 md:mt-6 rounded-[6vw] md:rounded-[3vw]">
                <p className="text-3xl md:text-5xl font-bold text-white w-fit ">Choose<br></br>Airpods or<br></br>an elligible<br></br>accessory</p>   
                <img src={smile} className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/4 w-12 md:w-16"></img>     
            </div>
           <Button desc="Shop" issue="first"/>
          
        </header>
    )
}
export default Header;