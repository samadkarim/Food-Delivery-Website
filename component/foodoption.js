import { imageGridCards } from "../utils/fooddata";
import Foodcart from "./foodcard";

export default function Foodoption(){
    return(
      <div className="max-w-[80%] container mx-auto mt-30 text-2xl font-bold">
      <h1 className="mt-5 mb-7">Order our best food options</h1>
      <div className="max-w-[100%] container mx-auto flex flex-wrap gap-3 mb-20">
        {
            imageGridCards.map((fooddata)=><Foodcart key={fooddata.id} fooddata={fooddata}></Foodcart>)
        }

      </div>
      </div>
    )
}