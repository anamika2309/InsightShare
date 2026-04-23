import { Outlet,Navigate } from "react-router-dom"
import AdminHeader from "./AdminHeader"
import Footer from "./Footer"
import { toast } from "react-toastify";
export default function AdminMain(){
     let isLogin=sessionStorage.getItem("isLogin")
        if(isLogin==null){
            toast.error("Please login!!")
            return <Navigate to={"/login"}/>
        }
    return(
        <>
        <AdminHeader/>
        <Outlet/>
        <Footer/>
        </>
    )
}