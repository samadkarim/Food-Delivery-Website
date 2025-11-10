import { Simmer } from "./simmereffect";
import Restcart from "./restcart";
import { useEffect, useState } from "react";
import { Simmereffect } from "./simmer";


export default function RestaurantApi() {
  
  const [restdata, setrestdata] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const Proxyserver = "https://cors-anywhere.herokuapp.com/";
      const swiggyApi =
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=30.7079738&lng=76.710337&is-seo-homepage-enabled=true";

      try {
        const response = await fetch(Proxyserver + swiggyApi);
        const json = await response.json();
        const list =
          json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
        setrestdata(list);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }
    fetchData();
  }, []);
  console.log(restdata);

 
    if(restdata.length==0)
      return <Simmer></Simmer>
    

 

  return (
    <div className=" flex flex-wrap max-w-[70%] mx-auto mt-20 gap-8 ">
      {restdata.map((restinfo) => (
        <Restcart key={restinfo.info.id} restInfo={restinfo} />
      ))}
    </div>
  );
}
