import Restheader from "./Restheader";
import { Outlet } from "react-router";



export default function Finalheader(){
  
    return(
        <>
        <Restheader></Restheader>
        <Outlet></Outlet>
        </>
        
    )
}