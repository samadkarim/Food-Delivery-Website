import Header from "./Header"
import Foodoption from "./foodoption"
import Groceries from "./Groceries"
import Newrestro from "./Newrestro"


 export function Home(){
    return(
        <>
         <Header></Header>
                <Foodoption/>
                <Groceries/>
                <Newrestro/>
               
        </>
    )
}