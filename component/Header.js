import { useState } from "react";
import { Link } from "react-router"
import SignIn from "./signin"

export default function Header(){
     const [showSignIn, setShowSignIn] = useState(false);
    return(
      <header className="bg-[#ff5200] font-serif">
        
        <div className="flex justify-between container mx-auto gap-1.5 py-8" >
            <img  className=" w-40 h-12" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png"></img>
            <div className=" text-white text-base font-bold flex gap-15 items-center">
               <a href="https://www.swiggy.com/corporate/">Swiggy Corporate</a>
               <a href="https://partner.swiggy.com/login#/swiggy">Partner with us</a>
               <a  className="border border-white py-3 px-4 rounded-2xl" href=""> Get the App</a>
               <button className="border border-black bg-black py-3 px-4 rounded-2xl cursor-pointer" onClick={() => setShowSignIn(true)}>Sign In</button>
            </div>
        </div>
        {showSignIn && (
        <div className="absolute top-24 right-10 z-50">
          <SignIn onClose={() => setShowSignIn(false)} />
        </div>
      )}
        <div className=" pt-16 pb-8 relative ">
            <img className="absolute left-0 top-0 h-[450px] w-[250px]" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png "></img>
            <img className="absolute right-0 top-0 h-[450px] w-[250px]" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"></img>
            <div className="text-5xl text-white max-w-[60%] container mx-auto flex text-center">
                Order food & groceries. Discover best restaurants. Swiggy it!
            </div>
            <div className="max-w-[60%] container mx-auto flex gap-5 mt-10 ">
                <input className="bg-white w-[40%] p-2 text-xl px-6 py-4 rounded-2xl" placeholder="Delhi India"></input>
                <input className="bg-white border w-[55%] text-xl px-6 py-4 rounded-2xl" placeholder="Search for restaurant items and more.. "></input>
            </div>
        </div>
        
        <div className="max-w-[80%] container mx-auto flex">
            <Link to="/RestaurantApi">
                <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png"></img>
            </Link>
            <a href="https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1">
            <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.png"></img>
            </a>
            <a href="https://www.swiggy.com/dineout">
               <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png"></img> 
            </a>
         </div>

      </header>
    )
    
}