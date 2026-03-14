import React from "react";
import {BlackBagIcon, CheckOutIcon, MenuBarsIcon, StoreFrontIcon, LogOutIcon } from "../assets"

const Sidebar = () => {
  return (
    <>
      <div className="w-18 h-248 m-4 rounded-md flex flex-col justify-between items-center bg-amber-200">
        <div className="w-9 h-67 m-2 flex flex-col justify-evenly">
          <img src={CheckOutIcon} alt="Check Out" />
          <img src={MenuBarsIcon} alt="Menu Bars" />
          <img src={StoreFrontIcon} alt="Store Front" />
          <img src={BlackBagIcon} alt="Black Bag" />
          </div>

          <div className="w-9 m-2 flex flex-col justify-evenly">
          <img src={LogOutIcon} alt="Log Out" />
          </div>
      </div>
    </>
  );
};

export default Sidebar;
