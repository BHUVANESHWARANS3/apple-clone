import small from "../assets/Images/macstudent.jpg";
import Button from "./Button";
import Lineargradient from "./Lineargradient";
function Mac() {
    return (
        <div style={{ backgroundImage: `url(${small})` }} className="h-[700px] bg-cover bg-center pb-4 text-white flex flex-col items-center justify-end">
            <Button desc="Learn more" issue="first"></Button>
        </div>
    )
}
export default Mac;