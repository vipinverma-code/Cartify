import React from "react";
import { Link, NavLink } from "react-router-dom";
import { MapPin } from "lucide-react";
import { FaCaretDown } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { Show, SignInButton, UserButton } from "@clerk/react";
import { CgClose } from "react-icons/cg";

const Navbar = ({location, getLocation, openDrowpdown,setOpenDropdown}) => {


  const toggleDropdown = ()=>{
    setOpenDropdown(!openDrowpdown)
  }
  return (
    <div className="bg-white py-3 shadow-2xl px-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* logo section */}
        <div className="flex gap-7 items-center">
          <Link to={"/"}>
            <h1 className="font-bold text-3xl">
              <span className="text-red-500 font-serif">C</span>artify
            </h1>
          </Link>
          <div className="flex gap-1 cursor-pointer text-gray-700 items-center">
            <MapPin className="text-red-500" />
            <span className="font-semibold">
              {location ? <div className="-space-y-2">
                <p>
                  {
                    location.country
                  }
                </p>
                <p>
                  {location.state}
                </p>
              </div> : "Add Address"}
            </span>
            <FaCaretDown onClick={toggleDropdown} />
          </div>
          {
            openDrowpdown ? <div className="w-[250px] h-max shadow-2xl z-50 bg-white fixed top-16 left-60
            border-2 p-5 border-gray-100 rounded-md">
              <h1 className="font-semibold mb-4 text-xl flex justify-between">Change Location <span onClick={toggleDropdown}><CgClose/></span></h1>
              <button onClick={getLocation} className="bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer hover:bg-red-400">Detect my location</button>
            </div> : null 
          }
        </div>
        {/* menu section */}

        <nav className="flex gap-10  items-center">
          <ul className="flex gap-7 items-center text-xl font-semibold">
            <NavLink
              to={"/"}
              className={({ isActive }) =>
                `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`
              }
            >
              <li>Home</li>
            </NavLink>

            <NavLink
              to={"/products"}
              className={({ isActive }) =>
                `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`
              }
            >
              <li>Products</li>
            </NavLink>

            <NavLink
              to={"/about"}
              className={({ isActive }) =>
                `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`
              }
            >
              <li>About</li>
            </NavLink>
            <NavLink
              to={"/contact"}
              className={({ isActive }) =>
                `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`
              }
            >
              <li>Contact</li>
            </NavLink>
          </ul>
          <Link to={"/cart"} className="relative">
            <IoCartOutline className="h-7 w-7" />
            <span className="bg-red-500 px-2 rounded-full absolute -top-3 -right-3 text-white">
              0
            </span>
          </Link>

          {/* Authentication Section */}

          <div className="hidden md:block ml-4">
            <Show when="signed-out">
              <SignInButton>
                <button className="bg-red-500 text-white px-4 py-2 rounded-md cursor-pointer hover:bg-red-600">
                  Sign In
                </button>
              </SignInButton>
            </Show>

            <Show when="signed-in">
              <UserButton />
            </Show>
          </div>
        </nav>
      </div>
    </div>
  );
};
export default Navbar;
