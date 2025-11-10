import { useSelector } from "react-redux"

export default function Checkout(){
    const item=useSelector(state=>state.cardslice.items);
    return (
        <div className="flex flex-col flex-wrap w-[95%] container mx-auto mt-10 justify-center items-center">
             <h1 className="font-bold text-3xl mb-10">Added item is:</h1>
            {    

                item.map((value)=><div key={value.id} >

                    <h1 className="font-bold text-xl text-gray-500">{value?.name}</h1>
                   </div>)
                   
            }
        </div>

    )
}