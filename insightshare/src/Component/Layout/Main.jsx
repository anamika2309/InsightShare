import { Outlet,Navigate } from "react-router-dom"

import Header from "./Header"
import Footer from "./Footer"
import { toast } from "react-toastify";

export default function Main (){
    //  let isLogin=sessionStorage.getItem("isLogin")
    //     if(isLogin==null){
    //         toast.error("Please login!!")
    //         return <Navigate to={"/login"}/>
    //     }
    return(
        <>
        <Header/>
        <Outlet/>
        <Footer/>

        </>
    )
}