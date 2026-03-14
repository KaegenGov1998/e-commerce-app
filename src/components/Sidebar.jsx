import React from "react";
import {BlackBagIcon} from "../assets"

const Sidebar = () => {
  return (
    <>
      <div className="w-18 h-248 m-4 rounded-md bg-amber-200">
        <div className="bg-amber-100"><img src={BlackBagIcon} alt="Black Bag" /></div>
      </div>
    </>
  );
};

export default Sidebar;
