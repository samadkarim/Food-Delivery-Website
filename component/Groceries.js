import {GroceryGridCard} from "../utils/groceries"
import Groceriescart from "./groceriescart";

export default function Groceries(){
    return(
      <div className="max-w-[80%] container mx-auto mt-20">
        <h1 className="font-bold text-2xl mt-30 mb-10">Shop groceries on Instamart</h1>
      <div className="max-w-[100%] container mx-auto flex flex-nowrap overflow-x-auto gap-5 ">
        
           {
              GroceryGridCard.map((fooddata)=><Groceriescart key={fooddata.id} fooddata={fooddata}></Groceriescart>)
           }
        

      </div>
      </div>
    )
}