import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";
import "../css/ScrollTop.css";

function ScrollTop(){

const [show,setShow]=useState(false);

useEffect(()=>{

window.addEventListener("scroll",()=>{

setShow(window.scrollY>500);

});

},[]);

return(

show &&

<button

className="scrollTop"

onClick={()=>window.scrollTo({

top:0,

behavior:"smooth"

})}

>

<FaArrowUp/>

</button>

);

}

export default ScrollTop;