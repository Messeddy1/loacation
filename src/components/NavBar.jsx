import React from "react";
import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav className="bg-white shadow-md py-4 px-8 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-primary">
        RentWheels
      </Link>
      <div className="space-x-6">
        <Link to="/add-vehicle" className="text-gray-700 hover:text-primary">
          add-vehicle
        </Link>
        <Link to="/dashboard" className="text-gray-700 hover:text-primary">
          dashboard
        </Link>
      </div>
    </nav>
  );
}
