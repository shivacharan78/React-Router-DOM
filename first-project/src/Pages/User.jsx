import React from "react";
import { useParams } from "react-router-dom";
function UserPage(){
    const {name} = useParams();
    return(
        <h1>Hi, {name} Welcome to React Single Page Application</h1>
    )
}
export default UserPage;