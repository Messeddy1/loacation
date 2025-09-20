import { BiCategoryAlt } from "react-icons/bi";
import { MdCarRental } from "react-icons/md";
import { IoLogoModelS } from "react-icons/io";
import { FiArrowLeftCircle, FiX } from "react-icons/fi";
import { NavLink } from "react-router-dom";
export default function Sidebar({ isOpen, onClose }) {
  return (
    <aside
      className={`fixed top-0 left-0 h-full w-64 bg-white shadow-md border-r transform transition-transform duration-300 z-50
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
    >
      {/* Header */}

      <div className="h-16 flex items-center px-6 border-b justify-between">
        <div className="flex items-center">
          <IoLogoModelS className="h-7 w-7 text-primary hover:text-primary" />
          <span className="ml-2 text-lg font-bold text-gray-900">
            RentWheels
          </span>
        </div>
        <button onClick={onClose} className="  text-primary hover:text-primary">
          <FiX className="w-6 h-6" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-4">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex items-center space-x-3 ${
              isActive ? "text-accent font-semibold" : "text-gray-700"
            } hover:text-accent`
          }
        >
          <FiArrowLeftCircle /> <span>Back to Dashboard</span>
        </NavLink>

        <NavLink
          to="/add-vehicle"
          className={({ isActive }) =>
            `flex items-center space-x-3 ${
              isActive ? "text-accent font-semibold" : "text-gray-700"
            } hover:text-accent`
          }
        >
          <IoLogoModelS /> <span>Add New Vehicule</span>
        </NavLink>
        <NavLink
          to="/category"
          className={({ isActive }) =>
            `flex items-center space-x-3 ${
              isActive ? "text-accent font-semibold" : "text-gray-700"
            } hover:text-accent`
          }
        >
          <BiCategoryAlt /> <span>Liste of Category</span>
        </NavLink>
        <NavLink
          to="/rentals"
          className={({ isActive }) =>
            `flex items-center space-x-3 ${
              isActive ? "text-accent font-semibold" : "text-gray-700"
            } hover:text-accent`
          }
        >
          <MdCarRental /> <span>Liste of Rentals</span>
        </NavLink>
      </nav>
    </aside>
  );
}
