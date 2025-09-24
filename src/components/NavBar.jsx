import React from "react";
import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <header className=" bg-white fixed z-50  w-full shadow-md py-4 px-8 flex justify-around">
      <nav className="">
        <Link to="/" className="text-2xl font-bold text-primary">
          RentWheels
        </Link>
        <div className="space-x-6"></div>
      </nav>
    </header>
  );
}
