export default function Groceriescart({fooddata}){
 return(
        <div className="flex-none ">
        <a target="_blank" href={fooddata?.action?.link}>
        <img  className="h-50 w-40 object-cover" src={"https://media-assets.swiggy.com/swiggy/image/upload/" + fooddata?.imageId}></img>
        </a>
        <h2>{fooddata?.action?.text}</h2>
       
        </div>

    )
}