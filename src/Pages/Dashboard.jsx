import { MdLuggage, MdReduceCapacity } from "react-icons/md";
import { GiCarDoor } from "react-icons/gi";
import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { useApi } from "../context/useApi";
import { FiEdit, FiTrash2, FiMenu, FiWind } from "react-icons/fi";
import { TbManualGearbox } from "react-icons/tb";
import { Link } from "react-router-dom";
import { IoLogoModelS } from "react-icons/io";
import toast from "react-hot-toast";
import TableLoader from "../components/TableLoader";
import Header from "../components/Header";

export default function Dashboard() {
  const { getAll, remove, loading, error, data, createLoading, create } =
    useApi();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  useEffect(() => {
    const fetchData = async () => {
      await getAll("vehicules");
    };
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this vehicle?")) {
      const result = await remove("vehicules", id);
      if (result.message) {
        toast.success(result.message);
        await getAll("vehicules");
      } else {
        alert("error", "somthing goes wrong !");
      }
    }
  };
  const handleSave = async (data) => {
    const respo = await create("offers", data);
    if (respo.message) {
      toast.success(respo.message);
    } else {
      alert("error", "somthing goes wrong !");
    }
  };

  if (loading) {
    return <TableLoader columns={10} rows={5} title="Vehicles Loading..." />;
  }

  return (
    <div className="min-h-screen bg-card">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {/* Header */}
      <Header setSidebarOpen={setSidebarOpen} />
      {/* Main Content */}
      <main className="max-w-5xl mx-auto bg-background shadow rounded mt-6 sm:mt-12 py-8 sm:py-10 px-4 sm:px-6">
        <h2 className=" sm:text-2xl font-bold mb-4 flex items-center gap-2 text-sm">
          Vehicles {data.length}
          <IoLogoModelS />
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-card text-card-foreground rounded-lg">
            <thead className="bg-primary text-primary-foreground">
              <tr>
                <th className="py-2 px-4 text-left">Brand</th>
                <th className="py-2 px-4 text-left">Model</th>
                <th className="py-2 px-4 text-left">Year</th>
                <th className="py-2 px-4 text-left">Price/Day</th>
                <th className="py-2 px-4 text-left">Category</th>
                <th className="py-2 px-4 text-left">Status</th>
                <th className="py-2 px-4 text-left">specifications</th>
                <th className="py-2 px-4 text-left">description</th>
                <th className="py-2 px-4 text-left">Photos</th>
                <th className="py-2 px-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data && data.length > 0 ? (
                data.map((vehicle) => (
                  <tr
                    key={vehicle.id}
                    className="border-b border-border hover:bg-muted text-center"
                  >
                    <td className="py-2 px-4 text-sm">{vehicle.brand}</td>
                    <td className="py-2 px-4 text-sm">
                      {" "}
                      <span className="px-2 py-1 rounded  bg-primary text-secondary-foreground">
                        {vehicle.model}
                      </span>
                    </td>
                    <td className="py-2 px-4 text-sm ">
                      <span className="px-2 py-1 rounded  bg-primary text-secondary-foreground">
                        {vehicle.year}
                      </span>
                    </td>
                    <td className="py-2 px-4 text-sm">
                      {vehicle.rental_price_per_day} MAD
                    </td>
                    <td className="py-2 px-4 capitalize">
                      <span className="px-2 py-1 rounded text-xs font-medium  bg-primary text-secondary-foreground">
                        {vehicle?.category?.name}
                      </span>
                    </td>
                    <td className="py-2 px-4">
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          vehicle.availability_status === "1"
                            ? "bg-secondary text-secondary-foreground"
                            : "bg-destructive text-destructive-foreground"
                        }`}
                      >
                        {vehicle.availability_status === "0"
                          ? "Rented"
                          : "Available"}
                      </span>
                    </td>
                    <td className="py-2 px-4 text-base">
                      {vehicle.specifications?.map((item, index) => (
                        <div
                          key={index}
                          className="grid grid-cols-2 gap-2 place-items-start"
                        >
                          <p className="flex items-center gap-2 text-sm">
                            <GiCarDoor /> {item.doors}
                          </p>
                          <p className="flex items-center gap-2 text-sm">
                            <MdReduceCapacity /> {item.passenger_capacity}
                          </p>

                          <p className="flex items-center gap-2 text-sm">
                            <FiWind />{" "}
                            {item.air_conditioning === 1 ? "Yes" : "No"}
                          </p>
                          <p className="flex items-center gap-2 text-sm">
                            <MdLuggage /> {item.luggage_capacity}
                          </p>
                          <p className="flex items-center gap-2 text-sm">
                            <TbManualGearbox /> {item.transmission}
                          </p>
                        </div>
                      ))}
                    </td>
                    <td className="py-2 px-4">
                      <span className="text-xs capitalize">
                        {vehicle.description}
                      </span>
                    </td>
                    <td className="py-2 px-4">
                      {vehicle.photo_url && vehicle.photo_url.length > 0 ? (
                        <img
                          src={vehicle.photo_url[0]}
                          alt="Vehicle"
                          className="w-12 h-12 object-cover rounded"
                        />
                      ) : (
                        <span className="text-gray-400 text-sm">No photo</span>
                      )}
                    </td>
                    <td className="py-2 px-4 flex gap-2">
                      <Link
                        to={`/edit-vehicle/${vehicle.id}`}
                        className="flex-1 text-sm flex items-center justify-center cursor-pointer gap-1 bg-primary text-primary-foreground rounded p-1 hover:bg-secondary"
                      >
                        <FiEdit />
                      </Link>
                      <button
                        onClick={() => handleDelete(vehicle.id)}
                        className="flex-1 text-sm flex items-center cursor-pointer justify-center gap-1 bg-destructive text-destructive-foreground rounded p-1 hover:bg-chart-1"
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="py-4 text-center text-muted-foreground"
                  >
                    No vehicles available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>{" "}
      </main>
    </div>
  );
}
