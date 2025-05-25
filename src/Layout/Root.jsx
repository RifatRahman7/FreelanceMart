import React from "react";
import { Outlet } from "react-router-dom";

const Root = () => {
    return (
        <div>
            {/* You can add a header or navigation here */}
            <Outlet />
        </div>
    );
};

export default Root;