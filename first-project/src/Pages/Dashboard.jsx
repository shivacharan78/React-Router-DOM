import React from "react";
import { Outlet } from "react-router-dom";
function Dashboard(){
    return (
        <>
        <h1>Dashboard</h1>
        <Outlet/>
        {/* in dashboard route we have child elements all those we will display there thats why <Outlet/> is used. */}
        </>
    )
}
export default Dashboard;