export default function Restrocart({rest}){
    return(
        <div className="flex-nowrap ">
            <a target="-blank" href={rest?.cta?.link}>
            <div className=" relative">
            <img className="max-w-sm rounded-2xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+rest?.info?.mediaFiles[0]?.url}></img>
            <p className="absolute left-4 bottom-4 font-bold text-xl object-cover text-white z-10">{rest?.info?.name}</p>
            <p className="absolute right-4 bottom-4 font-bold text-xl text-white z-10"><span className=" text-1 bg-green-700  rounded-[50%] text-white p-0.5 px-0.5">*</span> {rest?.info?.rating?.value}</p>
            <div className="absolute left-0 bottom-0 right-0 bg-gradient-to-t from-black h-16 to-transparent"></div>
            </div>
            </a>

        </div>
    )
}