import { useState } from "react"
import { addItems,IncrementItems,DecrementItems } from "./stored/cardslice"
import {useDispatch,useSelector} from "react-redux"
export default function Menucard({value}){
    const[count,setcount]=useState(0)
    const dispatch=useDispatch();
    
     
    function HandleItems(){
        setcount(1);
        dispatch(addItems(value));
    }
    function HandleIncrement(){
        setcount(count+1);
       dispatch( IncrementItems(value));

    }
     function HandleDecrement(){
        setcount(count-1);
       dispatch( DecrementItems(value));

    }
    return(
        <>
        <div className="flex w-full justify-between  pb-4 ">
            <div className="w-[80%] ">
               <p className="text-2xl text-gray-700 font-bold mb-1">{value.name}</p>
               <p className="text-xl">{"₹"+value?.price/100}</p>
               <span className="text-green-700 font-bold mr-1">{value?.ratings?.aggregatedRating?.rating}</span>
               <span>{"("+value?.ratings?.aggregatedRating?.ratingCountV2+")"}</span>
               <p>{value?.description}</p>
               </div>
            <div className=" w-48 h-36 relative">
                <img className="w-full h-36 object-cover rounded-3xl overflow-hidden" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+value?.imageId}></img>
                {
                (count===0)?(<button className="absolute bottom-0 left-1/2 -translate-x-1/2 border  rounded-2xl text-xl text-white px-6 py-1 bg-red-600 pointer cursor-pointer" onClick={()=>HandleItems()}>ADD</button>):(
                    <div className=" flex gap-3 absolute bottom-0 left-1/2 -translate-x-1/2 border border-black rounded-2xl text-2xl text-green-500 px-6 py-1 bg-white ">
                        <button className="text-black text-2xl font-bold cursor-pointer" onClick={()=>HandleDecrement()}>-</button>
                        <span>{count}</span>
                        <button className="text-black text-2xl font-bold cursor-pointer object-cover" onClick={()=>HandleIncrement()}>+</button>

                   </div>
                )

                }
                
                
            </div>
           </div>
        <hr className="mb-3 mt=2"></hr>
        </>
    )

}