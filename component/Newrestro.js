import { Restaurant } from "../utils/restaurant";
import Restrocart from "./Restrocart";
export default function Newrestro(){
    return(
        <div className="max-w-[80%] contaner mx-auto mt-20">
            <h1 className="text-2xl font-bold mb-10">Discover best restaurants on Dineout</h1>
            <div className="flex flex-nowrap overflow-x-auto mt-5 gap-4">
                 {
                  Restaurant.map((rest)=><Restrocart key={rest?.info?.id} rest={rest}></Restrocart>)
                 }
            </div>
        </div>
    )
}