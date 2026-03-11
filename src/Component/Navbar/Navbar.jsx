import React from 'react';
import { useState } from 'react';
import { Link } from 'react-router';
const Navbar = () => {
  
  const [active, setActive] = useState("");
    return (
        <div>
  
<div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li> <a 
               onClick={() => setActive("item1")}
              className={active === "item1" ? "bg-gray-500 text-white" : ""}>
                Home
                </a>
  </li>
        <li> <a 
               onClick={() => setActive("item2")}
              className={active === "item2" ? "bg-gray-500 text-white" : ""}>
                Contact
                </a>
  </li>
        
        <li><a 
               onClick={() => setActive("item3")}
              className={active === "item3" ? "bg-gray-500 text-white" : ""}>
                About
                </a></li>
        <li><a 
               onClick={() => setActive("item4")}
              className={active === "item4" ? "bg-gray-500 text-white" : ""}>
               Sign Up
                </a></li>
      </ul>
    </div>
    <a className="text-xl font-bold ml-3 ">Exclusive</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 gap-4">
     <Link to = '/' > <li> <a 
               onClick={() => setActive("item1")}
              className={active === "item1" ? "bg-gray-500 text-white" : ""}>
                Home
                </a></li> </Link>
      
      <li><a 
               onClick={() => setActive("item2")}
              className={active === "item2" ? "bg-gray-500 text-white" : ""}>
                Contact
                </a></li>
      
      <li><a 
               onClick={() => setActive("item3")}
              className={active === "item3" ? "bg-gray-500 text-white" : ""}>
              About
                </a></li>
      <li><a 
               onClick={() => setActive("item4")}
              className={active === "item4" ? "bg-gray-500 text-white" : ""}>
                Sign Up
                </a></li>
    </ul>
  </div>
  <div className="navbar-end">
    <div className="flex gap-2">
    <input type="text" placeholder="Search" className="input input-bordered w-24 md:w-auto" />
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"
            src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
        </div>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li>
          <a className="justify-between">
            Profile
            <span className="badge">New</span>
          </a>
        </li>
        <li><a>Settings</a></li>
        <li><a>Logout</a></li>
      </ul>
    </div>
  </div>
  </div>
</div>
        </div>
    );
};

export default Navbar;