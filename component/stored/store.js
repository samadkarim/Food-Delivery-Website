import { configureStore } from "@reduxjs/toolkit";
import cartreducer from "./cardslice";
 export const store=configureStore({
    reducer:{
        cardslice:cartreducer,
    }
 })

 