import React, { useEffect } from "react";
import {useSelector} from "react-redux";
import { GiCrossMark } from "react-icons/gi";
import { useDispatch } from "react-redux";
import { removeitems } from "../constants/cartSlice";
import {useState} from "react"

 function Cart()
 {
    let cartDetails=useSelector((store)=> store.cart.items);
    let [cartItem,setCartItem]=useState([])

    function getCartItem()
    {
      setCartItem(cartDetails.filter((value,index,array)=>array.findIndex((x)=>(x.card!=undefined?x.card.info.id:x.dish.info.id)===(value.card!=undefined?value.card.info.id:value.dish.info.id))===index))
    }

    let img_link="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/";
    let dispatch=useDispatch();
    let handleClick=(y)=>
    {
      let index=cartDetails.findIndex((x)=>(x.card!=undefined?x.card.info.id:x.dish.info.id)===y)
       dispatch(removeitems(index));
    }
    useEffect(()=>getCartItem(),[cartDetails])

    return(cartDetails.length==0? <div>
      <div></div>
      <div></div>
    </div>:
      <div className="w-[98vw] px-20 flex gap-[5%] mt-[8vh]">
        <div className="w-[60%] ">
          <div className="text-3xl flex justify-center font-serif  w-full">Cart Items</div>
          <div className=" flex flex-col gap-4 mt-[2rem] w-full">
            {
                cartItem.map((x,y)=>{
                  return (  
                  <div className="flex justify-end min-w-[100%]" key={y}>
                    <GiCrossMark onClick={()=>handleClick(x.card!=undefined?x.card.info.id:x.dish.info.id)} className="absolute cursor-pointer text-red-700"/>
                    <div className="flex justify-between bg-slate-100 items-center rounded-2xl p-5 w-full" key={y}>  
                      <div className="w-3/5 text-justify">
                          <div className="text-base font-serif font-semibold ">{x.card!=undefined?x.card.info.name:x.dish.info.name}</div>
                          <div className="text-lg font-sans font-semibold ">₹{(x.card!=undefined) ? x.card.info.price / 100 : x.dish.info.price ? x.dish.info.price / 100:x.dish.info.defaultPrice /100 }</div> 
                          <div id="about-line" className="text-base font-normal indent-5 w-3/4 text-slate-600">{x.card!=undefined?x.card.info.description:x.dish.info.description}</div> 
                      </div>
                      <div className="w-32 h-28 flex justify-center items-end ">
                          <img className="w-full h-full rounded-2xl" src={img_link+(x.card!=undefined?x.card.info.imageId:x.dish.info.imageId)}></img>
                      </div>
                    </div>
                  </div>)
                })
            }
          </div>
        </div>
        <div className="w-[35%] ">
          <div className="text-2xl flex justify-center w-full font-serif">Summary</div>
          <div className="mt-[2rem] font-serif">
            <div className="flex flex-col gap-1">
              {
                cartItem.map((x,y,z)=>{
                  return (<div className=" bg-slate-100 p-2 rounded-xl" key={y}>
                    
                    {
                      (()=>
                        {
                          let item=cartDetails.reduce((t,i,j)=>{
                          if ((x.card!=undefined?x.card.info.id:x.dish.info.id)===(i.card!=undefined?i.card.info.id:i.dish.info.id))
                          {
                            return t+=1;
                          }
                          else
                          {
                            return t;
                          }
                        },0)
                      return <div className="flex justify-between">
                        <div>{x.card!=undefined?x.card.info.name:x.dish.info.name}</div>
                        <div> * {item}</div>
                        <div>₹{item * ((x.card!=undefined) ? x.card.info.price / 100 : x.dish.info.price ? x.dish.info.price / 100:x.dish.info.defaultPrice /100 )}</div>
                      </div>
                    })()
                    }
                    
                  </div>)
                })
              }
              <div className=" bg-[#eef8c2] p-2 rounded-xl">
                <div>Total Items : {cartDetails.length}</div>
              </div>
              <div className=" bg-[#eef8c2] p-2 rounded-xl">
                <div>Total Cost : ₹ { cartDetails.reduce((t,x,y,z)=>{ return t+=(x.card!=undefined) ? x.card.info.price / 100 : x.dish.info.price ? x.dish.info.price / 100:x.dish.info.defaultPrice /100 },0)}</div>
              </div>
              <button className=" bg-[#b4eaf3] p-2 rounded-xl">Proceed to checkout</button>
            </div>
          </div>
        </div>
      </div>
    )
 }

 export default Cart;