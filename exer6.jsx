import React from "react";
import { useEffect, useState } from "react";

function windowresizing(){
    const [width, setWidth] = useState({width: window.innerWidth});
    //add event listener to window object
    window.addEventListener("resize", handleResize);
return(
    <div>
        <p>Window Width: {width.width}</p>
    </div>
)
}export default windowresizing;