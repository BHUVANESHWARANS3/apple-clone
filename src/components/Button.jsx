function Button(props) {
    const style = (props.issue) ==="first" ? "bg-transparent text-blue-600 border-blue-600 hover:bg-blue-600 hover:text-white" : "bg-[#007AFF] text-white" ;
    console.log(style)
    return (<div className={`font-Roboto mt-5 border p-3 px-6 rounded-full min-w-28 max-w-fit text-center font-medium text-xl ${style}`} >
        <button>{props.desc}</button>
    </div>)
}
export default Button;