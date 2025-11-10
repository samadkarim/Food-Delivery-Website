import { useEffect, useState } from "react";
import { Link, useParams } from "react-router"
import Menucart from "./Menucart";
import { Simmereffect } from "./simmer";


export default function Resturantmenu() {
   const [Data, setData] = useState([]);
   const {id}=useParams();
   const[select,setselect]=useState(null);
   
   
  useEffect(() => {
    async function fetchData() {
      const Proxyserver = "https://cors-anywhere.herokuapp.com/";
      const swiggyApi =`https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;

      try {
        const response = await fetch(Proxyserver + swiggyApi);
        const json = await response.json();
        const list =
         json?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards || [];
        const filterData = list.filter((items)=> 'title' in items?.card?.card)
        setData(filterData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }
    fetchData();
  }, []);

    
  
  console.log(Data)
  if (Data.length==0) 
    return <Simmereffect />;
  

  return(
    
     <div className="w-[80%] container mx-auto mt-20 mb-10 ml-35">
        <Link to={`/city/chandigarh/${id}/search`}>
             <div className=" w-[80%] container mx-auto mt-20 mb-10 ml-25"> 
              <p className="text-center py-2 px-2 border-1 w-full font-semibold rounded-3xl">Search for dishes</p>
              </div >
              </Link>

            
            <div className=" w-[80%] container mx-auto mt-20 mb-10 ml-25">
       
         <button className={` px-5  py-1 border rounded-xl mr-10 font-bold  ${select==="Veg"?"bg-green-700":"bg-gray-200"}`} onClick={()=>setselect(select==='Veg'?null:"Veg")}>Veg</button>
             <button className={` px-2 py-1 border rounded-xl font-bold ${select==="Non-veg"?"bg-red-700":"bg-gray-200"}`} onClick={()=>setselect(select==="Non-veg"?null:"Non-veg")}>Non-veg</button>
           </div>


    <div className="w-[80%] mx-auto mt-2">
        {
            Data.map((menuitems)=><Menucart key={menuitems?.card?.card?.title } menuitems={menuitems?.card?.card} foodselected={select}></Menucart>)
        }

    </div>
    </div>
    
  ) 
}
