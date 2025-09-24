import { MdLuggage, MdReduceCapacity } from "react-icons/md";
import { GiCarDoor } from "react-icons/gi";
import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { useApi } from "../context/useApi";
import { FiEdit, FiTrash2, FiWind } from "react-icons/fi";
import { TbManualGearbox } from "react-icons/tb";
import { Link } from "react-router-dom";
import { IoLogoModelS } from "react-icons/io";
import toast from "react-hot-toast";
import TableLoader from "../components/TableLoader";
import Header from "../components/Header";

export default function Dashboard() {
  const { getAll, remove, loading, data, create } = useApi();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    getAll("vehicules");
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this vehicle?")) {
      const result = await remove("vehicules", id);
      if (result.message) {
        toast.success(result.message);
        await getAll("vehicules");
      } else {
        toast.error("Something went wrong!");
      }
    }
  };

  if (loading) {
    return <TableLoader columns={10} rows={5} title="Vehicles Loading..." />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <Header setSidebarOpen={setSidebarOpen} />

      <main className="max-w-6xl mx-auto mt-6 sm:mt-12 px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl font-bold mb-6 flex items-center gap-2">
          Vehicles ({data.length}) <IoLogoModelS />
        </h2>

        <div className="overflow-x-auto bg-card rounded-md shadow">
          <table className="min-w-full text-sm">
            <thead className="bg-primary text-primary-foreground text-left text-xs sm:text-sm">
              <tr>
                <th className="py-3 px-4">Brand</th>
                <th className="py-3 px-4">Model</th>
                <th className="py-3 px-4">Year</th>
                <th className="py-3 px-4">Price/Day</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Specifications</th>
                <th className="py-3 px-4">Description</th>
                <th className="py-3 px-4">Photo</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data && data.length > 0 ? (
                data.map((vehicle) => (
                  <tr
                    key={vehicle.id}
                    className="odd:bg-muted/40 even:bg-muted hover:bg-accent transition"
                  >
                    <td className="py-3 px-4">{vehicle.brand}</td>
                    <td className="py-3 px-4 font-semibold">{vehicle.model}</td>
                    <td className="py-3 px-4">{vehicle.year}</td>
                    <td className="py-3 px-4">
                      {vehicle.rental_price_per_day} MAD
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 rounded bg-primary/20 text-primary text-xs font-medium">
                        {vehicle?.category?.name}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          vehicle.availability_status === "1"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {vehicle.availability_status === "0"
                          ? "Rented"
                          : "Available"}
                      </span>
                    </td>
                    <td className="py-3 px-4 space-y-1">
                      {vehicle.specifications?.map((item, index) => (
                        <div
                          key={index}
                          className="flex flex-wrap gap-2 text-xs text-gray-700"
                        >
                          <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-full">
                            <GiCarDoor /> {item.doors}
                          </span>
                          <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-full">
                            <MdReduceCapacity /> {item.passenger_capacity}
                          </span>
                          <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-full">
                            <FiWind />{" "}
                            {item.air_conditioning === 1 ? "AC" : "No AC"}
                          </span>
                          <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-full">
                            <MdLuggage /> {item.luggage_capacity}
                          </span>
                          <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-full">
                            <TbManualGearbox /> {item.transmission}
                          </span>
                        </div>
                      ))}
                    </td>
                    <td className="py-3 px-4 text-gray-600">
                      {vehicle.description?.length > 50
                        ? vehicle.description.substring(0, 50) + "..."
                        : vehicle.description}
                    </td>
                    <td className="py-3 px-4">
                      {vehicle.photo_url?.length > 0 ? (
                        <img
                          src={vehicle.photo_url[0]}
                          alt="Vehicle"
                          className="w-14 h-14 object-cover rounded-xl shadow-sm"
                        />
                      ) : (
                        <span className="text-gray-400 text-xs">No photo</span>
                      )}
                    </td>
                    <td className="py-3 px-4 flex gap-2">
                      <Link
                        to={`/edit-vehicle/${vehicle.id}`}
                        className="px-2 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded flex items-center gap-1 text-xs"
                      >
                        <FiEdit /> Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(vehicle.id)}
                        className="px-2 py-1 bg-red-500 hover:bg-red-600 text-white rounded flex items-center gap-1 text-xs"
                      >
                        <FiTrash2 /> Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="10" className="py-6 text-center text-gray-500">
                    No vehicles available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
