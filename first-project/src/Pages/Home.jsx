import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
function HomePage(){
    const navigate =useNavigate();
    const [name,setName]=useState();
    function GoToUserPage(){
        navigate(`/user/${name}`)
    }
    return(
        <>
        <h1>Welcome,to Home Page</h1>
        <input type="text" placeholder="Enter your Friends Name:" onChange={(e)=>{
            setName(e.target.value)
        }} value={name}/>
        <button onClick={()=>{GoToUserPage()}}>Proceed</button>
        </>
        
    )
}
export default HomePage;