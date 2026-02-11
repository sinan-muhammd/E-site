import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4">
      <div className="container mx-auto flex justify-between items-center">

        <div className="flex items-center bg-white rounded-lg overflow-hidden">
          <input
            type="text"
            placeholder="Search..."
            className="px-4 py-2 text-black outline-none w-64"
          />
          <button className="">
            Search
          </button>
        </div>


        <Link
          to="/login"
          className="bg-green-500 px-4 py-2 rounded "
        >
          Login
        </Link>

      </div>
    </nav>
  );
};

export default Navbar;
