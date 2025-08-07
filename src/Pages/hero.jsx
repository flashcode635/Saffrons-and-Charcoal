import React,{useState} from "react";
import '../Styles/hero.css'
import { Navbar } from "./navbar";
import { ErrorBoundary } from "./error";

export default function Hero(){
    return(
        <>
        <div className="home-page-hero-section">
<ErrorBoundary>

        <Navbar/>
</ErrorBoundary>
        <div className="  pt-[50px] ">
            
            <div className="home-page-outer-input ">
                <p className="hero-color">

            <h1 className="text-6xl ">Order Anytime  </h1>
            <h1 className="text-6xl  ">Count on Delivery </h1>
            <h1 className="text-6xl  mb-[50px] ">AnyTime..... </h1>

                </p>

          <div className="relative w-full ">
          
  <input
    type="text"
    placeholder="Enter your favourite dish"
    className="inputbox h-[50px]  bg-amber-50 pl-12 pr-4 focus:outline-none rounded-md w-[500px] "
  />

  <img   
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFQmBNUVy_A40XXaF62zIY7hM7G34qfoCihg&s"
    className="absolute left-3 top-1/2 transform -translate-y-1/2 h-6 w-6"/>
    <button 
    type="submit"
    className="text-amber-50 bg-black h-[50px] p-2 ml-4 cursor-pointer inset-shadow-sm inset-shadow-gray-500 active:scale-95" 
    style={{borderRadius:'10px', fontFamily:'sans-serif'}}>  Find Food </button>
          </div>
            </div>
        </div>
        </div>
    
        </>
    )
}