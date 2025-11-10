import { Link } from "react-router";
import { useSelector } from "react-redux"
export default function Restheader(){
    const counter=useSelector(state=>state.cardslice.count);
    return(
        <div className="w-[80%] mx-auto flex justify-between bg-gray-100 py-4 px-2 mt-2  rounded-2xl border">
        <p className="text-orange-600 text-3xl font-bold ml-5 ">Swiggy</p>
        <Link to={"/Checkout"}>
        <p className="text-black text-3xl forn-bold mr-3  bg-gray-200 px-2 py-1 rounded-2xl">Cart{`(${counter})`}</p>
        </Link>
        </div>
    )
}