import { useState } from "react";
import { useParams } from "react-router"
export function Searchfood(){
    const {id}=useParams();
    const[food,setfood]=useState("")
    return(
        <div className=" w-[80%] mx-auto mt-10">
    <div className="w-[80%] mx-auto mt-10 relative">
    <input placeholder="Search heare ..." className=" bg-gray-100 w-full px-2 py-1 border-1 text-2xl text-center rounded-2xl" onChange={(e)=>setfood(e.target.value)}></input>
    <p className="absolute left-2 bottom-2 text-black font-bold text-3xl">{"->"}</p>
    </div>
    
    </div>

    )

}