import { useState } from "react"
import Menucard from "./Menucard"
export default function  Menucart({menuitems ,foodselected}){
    const[isopen,setopen]=useState(true);
    
    
    if("categories" in menuitems){
        return(
        <div className="w-full">
         <p className="text-2xl font-bold">{menuitems.title}</p>   
         <div>
            {
                menuitems?.categories?.map((items)=><Menucard key={items?.title} value={items} foodselected={foodselected}></Menucard>)
            }
         </div>

        </div>
        )
    }
    if(!isopen){
        return (
            <div className="w-full ">
            <div className="flex justify-between w-full">
            <p className="text-3xl font-bold mb-4">{menuitems.title}</p>
            <button className="text-3xl font-bold mr=10" onClick={()=>setopen(!isopen)}>{isopen?'^':'⌄'}</button>
            </div>
            <div className="h-6 bg-gray-200"></div>

            </div>
        )
    } 
    if(foodselected==="Veg"){
        return(
             <div className="w-full">
         <div className="flex justify-between w-full">
            <p className="text-3xl font-bold mb-2">{menuitems.title}</p>
            <button className="text-3xl font-bold mr=10" onClick={()=>setopen(!isopen)}>{isopen?'^':'⌄'}</button>
            </div>

        
        <div>
            {
         menuitems?.itemCards?.filter((food)=>"isVeg" in food?.card?.info).map((value)=><Menucard key={value?.card?.info?.id} value={value?.card?.info}></Menucard>)
            }
                        <div className="h-6 bg-gray-200"></div>
        </div>
        </div>
        

        )
    }
       if(foodselected==="Non-veg"){
        return(
             <div className="w-full">
         <div className="flex justify-between w-full">
            <p className="text-3xl font-bold mb-4">{menuitems.title}</p>
            <button className="text-3xl font-bold mr=10" onClick={()=>setopen(!isopen)}>{isopen?'^':'⌄'}</button>
            </div>

        
        <div>
            {
         menuitems?.itemCards?.filter((food)=>!("isVeg" in food?.card?.info)).map((value)=><Menucard key={value?.card?.info?.id} value={value?.card?.info}></Menucard>)
            }
                        <div className="h-6 bg-gray-200"></div>
        </div>
        </div>
        

        )
    }
       return(
        
        
          <div className="w-full">
         <div className="flex justify-between w-full">
            <p className="text-3xl font-bold mb-2">{menuitems.title}</p>
            <button className="text-3xl font-bold mr=10" onClick={()=>setopen(!isopen)}>{isopen?'^':'⌄'}</button>
            </div>

        
        <div>
            {
         menuitems?.itemCards?.map((value)=><Menucard key={value?.card?.info?.id} value={value?.card?.info}></Menucard>)
            }
                        <div className="h-6 bg-gray-200"></div>
        </div>
        </div>
        

    )

}