import React from "react";
import ReactDOM from "react-dom/client";
import { Home } from "../component/Home";
import RestaurantApi from "../component/ResturantApi";
import { BrowserRouter, Routes, Route } from 'react-router';
import Resturantmenu from "../component/Resturantmenu";
import { Searchfood } from "../component/Searchfood";
import Finalheader from "../component/finalheader";
import { store } from "../component/stored/store";
import {Provider} from "react-redux";
import Checkout from "../component/stored/checkout";

function App(){
    return (
      <>
      <Provider store={store}>
         <BrowserRouter>
            <Routes>
               <Route path="/" element={<Home></Home>}></Route>
               <Route element={<Finalheader></Finalheader>}>
               <Route path="/RestaurantApi" element={<RestaurantApi></RestaurantApi>}> </Route>
               <Route path="/city/chandigarh/:id" element={<Resturantmenu></Resturantmenu>}></Route>
               <Route path="/city/chandigarh/:id/search" element={<Searchfood></Searchfood>}></Route>
               <Route path="/Checkout"element={<Checkout></Checkout>}></Route>
               </Route>
            </Routes>
         </BrowserRouter>
         </Provider>
         </>
        
    )
}
ReactDOM.createRoot(document.getElementById("root")).render(<App/>);