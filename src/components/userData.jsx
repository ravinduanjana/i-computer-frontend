import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

    
    
    
    export default function UserData(){
        const [user , setUser] = useState(null)
        const [state , setState] = useState("me")

        useEffect(
            ()=>{
                const token = localStorage.getItem("token")
                if(token != null){
                axios.get(import.meta.env.VITE_API_URL + "/users/profile" ,{
                headers : {
                    Authorization: `Bearer ${token}`,
            }
        }
        ).then(
            (response)=>{
                console.log("response.data")
                setUser(response.data)
            }
        )
            }}, []
        )




        return(
            <>
                    {user==null?<div className="w-[150px] h-[50px] flex items-center justify-center">


                        <Link to={"/login"} className="text-black hover:text-white hover:border-2 m-2 " >Login</Link>
                        <Link to={"/register"} className="text-black hover:text-white hover:border-2 m-2" > Register</Link>
        
                    </div>
                    : <div className="w-[150px] h-[50px] flex items-center justify-center">
                        
                            <div className="w-[150px] h-[60px] flex rounded-full overflow-hidden items-center justify-between">

                                <img
                            src={user.image || "/images/default-profile.png"}
                            alt="User Profile"
                            onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = "/images/default-profile.png";
                            }}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                        />
                        


                            </div>
                        <select value={state} onChange={
                            (e)=>{
                                setState(e.target.value)
                                if(e.target.value == "orders"){
                                    window.location.href = "/my-orders"
                                }
                                if(e.target.value == "settings"){
                                    window.location.href ="/settings"
                                }
                                if(e.target.value == "logout"){
                                    localStorage.removeItem("token")
                                    window.location.href ="/login"
                                }
                                setState("me")
                            }
                        } 
                        
                        className="bg-transparent text-black font-semibold cursor-pointer ">
                            <option value ="me" className="bg-accent p-2">{user.firstName}</option>
                            <option value="orders" className="bg-accent p-2">My orders</option>
                            <option value="settings" className="bg-accent p-2">Settings</option>
                            <option value="logout" className="bg-accent p-2">Logout</option>
                            

                        </select>

                    </div>
    }
            </>
)}