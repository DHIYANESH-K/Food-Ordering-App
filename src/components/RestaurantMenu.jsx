import React, { useEffect, useState } from "react"
import { useParams } from "react-router" 
import RestaurantMenuList from "./RestaurantMenuList";
import { MdStars } from "react-icons/md";
// import { CgArrowLongDownR } from "react-icons/cg";
import { RiArrowDropUpLine } from "react-icons/ri";
import { RiArrowDropDownLine } from "react-icons/ri";
import BottomLine from "./BottomLine"
import Playstore from "../image/Google_Play.png"
import Appstore from "../image/App_Store.png"

const RestaurantMenu = () =>{
    let [useData,setUseData]=useState([]);
    let [resInfo,setResInfo]=useState(null);
    // let [resAdd,setResAdd]=useState([]);
    let {RestaurentMenu}=useParams();
    // let img_link="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/"
     function getUseData(){
        fetch("https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=11.0224581&lng=76.9565196&restaurantId="+RestaurentMenu)
        .then((data)=>{
           return data.json()
        })
        .then((val)=>{
            let result=val.data.cards[5]==undefined?val.data.cards[4].groupedCard.cardGroupMap.REGULAR.cards:val.data.cards[5].groupedCard.cardGroupMap.REGULAR.cards;
            let filterResult=result.filter((x,y,z)=>{
                return x.card.card.title!=undefined;
            })
            let address=result.filter((x,y,z)=>{
                return x.card.card.text!=undefined || x.card.card.completeAddress!=undefined;
            })
            setResInfo(val.data.cards[2].card.card.info);
            console.log(val.data.cards[2].card.card.info)
            setUseData(filterResult);
            // setResInfo(address);
        })
    }
    useEffect(()=>getUseData(),[])
   if(useData.length==0)
   {
     return <BottomLine/>
   }
   else{
    return(<div className="flex flex-col items-center">
        <div  className="w-3/5 py-10">
            <div className=" text-2xl font-serif flex justify-center mr-[600px] mb-5 font-semibold gap-y-7">{resInfo.name}</div>
            <div className="bg-slate-50 p-7 gap-x-4 rounded-2xl shadow-lg shadow-slate-500 border-4">
              <div className="flex flex-row gap-x-1 font-semibold">
                < MdStars  className=" h-7 w-5 ml-2 text-green-600"/>
                <p className="text-lg font-bold ">{resInfo.avgRatingString}</p>
                <p className="ml-3 text-sm my-1 font-sans font-semibold">({resInfo.totalRatingsString})</p>
                <span className="text-sm my-1 ml-3 ">{resInfo.costForTwoMessage}</span>
              </div>
                <div className="flex gap-y-2 mt-2">
                    <div className="flex flex-col">
                        <RiArrowDropUpLine  className="w-9 h-7"/>
                        <RiArrowDropDownLine className="w-9 h-7"/>
                    </div>
                    <div className="flex flex-col font-semibold text-sm  gap-2">
                        <p className="mt-1">{resInfo.areaName}</p>
                        <p>{resInfo.sla.slaString}</p>
                    </div>
                </div>
            </div>
        </div>
        <p className="text-xl flex font-serif justify-center font-bold mb-3">MENU ITEMS</p>
        <div  className="flex flex-col items-center gap-5 w-full mb-10">
            {
                useData.map((x,y,z)=>{
                    return(<RestaurantMenuList key={y} list={x}/>)
                })
            }
        </div>
    </div>)
   }
    
   
}
export default RestaurantMenu;   