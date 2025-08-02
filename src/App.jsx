import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Section from "./components/Section";
import IPad from "./components/Ipad";
import Iwatch from "./components/Iwatch";
import Mac from "./components/Mac";
import Airpod from "./components/Airpod";
import Macbook from "./components/Macbook";
import Trade from "./components/Trade";
import Slider from "./components/Slider";
import Footer from "./components/Footer";
function App() {


  return (
    <>
      <Navbar />
      <p className="font-Roboto text-center text-[16px] font-normal md:font-medium md:text-xl mt-2">Get up to 12 months of No Cost EMI plus up to ₹8000.00 instant cashback on selected products with eligible cards. <span className="text-blue-600 font-medium cursor-pointer">Shop {">"}</span></p>
      <Header />
      <Hero />
      <Section />
      <div className="grid md:grid-cols-2 grid-cols-1 md:p-3 gap-3">
        <IPad />
        <Iwatch />
        <Mac />
        <Airpod/>
        <Macbook/>
        <Trade />
      </div>
      <Slider/>
      <Footer/>
    </>
  )
}

export default App
