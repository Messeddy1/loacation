import React from "react";
import { FiMenu } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function Header({ setSidebarOpen }) {
  return (
    <header className="bg-background shadow-sm border-b sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-primary hover:text-primary/50"
            >
              <FiMenu className="w-6 h-6" />
            </button>
            <h1 className="text-lg sm:text-xl font-bold text-gray-900">
              Manage Vehicles
            </h1>
          </div>
          <span className="text-gray-500 hidden sm:block">Welcome back!</span>
          <Link to="/" className="text-gray-900 cursor-pointer hidden sm:block">
            Back to Home{" "}
          </Link>
        </div>
      </div>
    </header>
  );
}
