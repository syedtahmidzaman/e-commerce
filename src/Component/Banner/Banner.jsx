import React from 'react';
import Image from "../../assets/Frame 560.png"
import { FaGripLinesVertical } from "react-icons/fa6";
import { useState } from 'react';
import { Link } from 'react-router';

const Banner = () => {
    const [active, setActive] = useState("");
    return (
        <div className='flex  justify-center  '>
            <div className=' mt-6 mr-10 text-2xl font-light '>
                <ul className="menu  gap-4">
     <Link to= "/woman">
      <li><a 
               onClick={() => setActive("item1")}
              className={active === "item1" ? "bg-gray-500 text-white" : ""}>
               <h1 className='text-xl'> Woman’s Fashion</h1>
                </a></li>
     </Link>
      
      <li><a 
               onClick={() => setActive("item2")}
              className={active === "item2" ? "bg-gray-500 text-white" : ""}>
               <h1 className='text-xl'> Men’s Fashion</h1>
                </a></li>
      
      <li><a 
               onClick={() => setActive("item3")}
              className={active === "item3" ? "bg-gray-500 text-white" : ""}>
              <h1 className='text-xl'> Electronics</h1>
                </a></li>
      <li><a 
               onClick={() => setActive("item4")}
              className={active === "item4" ? "bg-gray-500 text-white" : ""}>
                <h1 className='text-xl'> Home & Lifestyle</h1>
                </a></li>
      <li><a 
               onClick={() => setActive("item5")}
              className={active === "item5" ? "bg-gray-500 text-white" : ""}>
              <h1 className='text-xl'> Medicine</h1> 
                </a></li>
      <li><a 
               onClick={() => setActive("item6")}
              className={active === "item6" ? "bg-gray-500 text-white" : ""}>
               <h1 className='text-xl'> Sports & Outdoor</h1>
                </a></li>
      <li><a 
               onClick={() => setActive("item7")}
              className={active === "item7" ? "bg-gray-500 text-white" : ""}>
               <h1 className='text-xl'>Baby’s & Toys</h1>
                </a></li>
      <li><a 
               onClick={() => setActive("item8")}
              className={active === "item8" ? "bg-gray-500 text-white" : ""}>
              <h1 className='text-xl'> Groceries & Pets</h1>
                </a></li>
      <li><a 
               onClick={() => setActive("item9")}
              className={active === "item9" ? "bg-gray-500 text-white" : ""}>
             <h1 className='text-xl'>Health & Beauty</h1>
                </a></li>
    </ul>
               
            </div>
        <div>
          <div className="border border-gray-400 h-132 mr-6 "></div>
        </div>
           <div className='mt-6 mb-6'>
             <img className='w-6xl h-full' src={Image} alt="" />
           </div>
        </div>
    );
};

export default Banner;