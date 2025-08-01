import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import add_icon from "../assets/add_icon.svg";
import upload_icon from "../assets/upload.png";

const Dashboard = () => {
  return (
    <div className="flex items-start min-h-screen">
      <div className="inline-block min-h-screen border-r-2">
        <ul className="flex flex-col items-start pt-5 text-gray-800">
          <li>
            <NavLink
              className={({ isActive }) =>
                `flex items-center p-3 sm:px-6 gap-2 w-full hover:bg-[#9d75eb] ${
                  isActive && "bg-[#814de5] border-r-4 border-[#692be0]"
                }`
              }
              to={"/dashboard/add-agent"}
            >
              <img className="min-w-5" src={add_icon} alt="" />
              <p className="max-sm:hidden">Add Agent </p>
            </NavLink>
          </li>

          <li>
            <NavLink
              className={({ isActive }) =>
                `flex items-center p-3 sm:px-6 gap-2 w-full hover:bg-[#9d75eb] ${
                  isActive && "bg-[#814de5] border-r-4 border-[#692be0]"
                }`
              }
              to={"/dashboard/upload-task"}
            >
              <img className="w-4" src={upload_icon} alt="" />
              <p className="max-sm:hidden">Upload Task</p>
            </NavLink>
          </li>
        </ul>
      </div>

      <div className="flex-1 h-full p-2 sm:p-5">
        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;
