import { MdCarRental } from "react-icons/md";
import { MdCancel } from "react-icons/md";
import { GiConfirmed } from "react-icons/gi";
import React, { useEffect, useState } from "react";
import { useApi } from "../context/useApi";
import TableLoader from "../components/TableLoader";
import Sidebar from "../components/Sidebar";
import { FiCalendar, FiMail, FiMenu, FiPhone } from "react-icons/fi";
import { IoCarSportOutline } from "react-icons/io5";
import toast from "react-hot-toast";
import Header from "../components/Header";

export default function Rentals() {
  const { getAll, loading, data, update, updateLoading } = useApi();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  useEffect(() => {
    const fetchData = async () => {
      await getAll("rentals");
    };
    fetchData();
  }, []);

  const handleConfirmation = async (id) => {
    const formData = new FormData();
    formData.append("_method", "PUT");
    formData.append("confirmation", "1");
    const resp = await update("rentals", id, formData);
    await getAll("rentals");
    toast.success(resp.message);
  };
  const handleCanceled = async (id) => {
    const formData = new FormData();
    formData.append("_method", "PUT");
    formData.append("confirmation", "0");
    const resp = await update("rentals", id, formData);
    await getAll("rentals");
    toast.success(resp.message);
  };

  if (loading || updateLoading) {
    return <TableLoader columns={5} rows={6} title="Rentals Loading..." />;
  }
  return (
    <div className="min-h-screen bg-card">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {/* Header */}
      <Header setSidebarOpen={setSidebarOpen} />
      <div className="max-w-5xl mx-auto bg-background shadow rounded mt-6 sm:mt-12 py-8 sm:py-10 px-4 sm:px-6">
        <h2 className=" sm:text-2xl font-bold mb-4 flex items-center gap-2 text-sm">
          <MdCarRental /> Rentals List {data.length}
        </h2>

        <div className="overflow-x-auto">
          <table className="min-w-full bg-card text-card-foreground rounded-lg">
            <thead className="bg-primary text-primary-foreground">
              <tr>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Rental Dates</th>
                <th className="px-4 py-3">Rental Days</th>
                <th className="px-4 py-3">Total Price</th>
                <th className="px-4 py-3">Vehicle</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((rental) => (
                <tr
                  key={rental.id}
                  className="border-b border-border hover:bg-muted text-start"
                >
                  {/* Customer */}
                  <td className="px-4 py-3 text-xs font-medium text-gray-900 dark:text-gray-100">
                    {rental.full_name}
                  </td>

                  {/* Contact */}
                  <td className="px-4 py-3 text-xs text-gray-600 dark:text-gray-300">
                    <div className="flex items-center gap-2">
                      <FiMail /> {rental.email}
                    </div>
                    <div className="flex text-xs items-center gap-2">
                      <FiPhone /> {rental.phone}
                    </div>
                  </td>

                  {/* Rental Dates */}
                  <td className="px-4 py-3 text-xs text-gray-600 dark:text-gray-300">
                    <div className="flex items-center gap-2">
                      <FiCalendar /> {rental.rental_start_date}
                    </div>
                    <div className="flex items-center gap-2">
                      <FiCalendar /> {rental.rental_end_date}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs  text-gray-900 dark:text-gray-300">
                    <div className="flex items-center  justify-center gap-2">
                      <FiCalendar />{" "}
                      {(new Date(rental.rental_end_date) -
                        new Date(rental.rental_start_date)) /
                        (1000 * 60 * 60 * 24)} days
                    </div>
                  </td>

                  {/* Total Price */}
                  <td className="px-4 py-3 text-sm font-semibold text-primary">
                    {rental.total_price} MAD
                  </td>

                  {/* Vehicle */}
                  <td className="px-4 py-3 text-xs text-gray-700 dark:text-gray-300">
                    <div className="flex items-center gap-2">
                      <IoCarSportOutline className="text-blue-500" />
                      <span>
                        {rental.vehicule?.brand} {rental.vehicule?.model} (
                        {rental.vehicule?.year})
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {rental.vehicule?.availability_status === "1"
                        ? "Available"
                        : "Rented"}{" "}
                      - {rental.vehicule?.rental_price_per_day} MAD/day
                    </p>
                  </td>
                  <td className="py-2 px-4 flex gap-2">
                    {rental.confirmation == 1 ? (
                      <span className="text-green-600 font-semibold">
                        Confirmed
                      </span>
                    ) : rental.confirmation == 0 ? (
                      <span className="text-red-600 font-semibold">
                        Cancelled
                      </span>
                    ) : (
                      <>
                        <button
                          onClick={() => handleConfirmation(rental.id)}
                          className="flex-1 text-sm flex items-center cursor-pointer justify-center gap-1 bg-accent text-secondary-foreground rounded p-1 hover:bg-secondary"
                        >
                          <GiConfirmed />
                        </button>
                        <button
                          onClick={() => handleCanceled(rental.id)}
                          className="flex-1 text-sm flex items-center cursor-pointer justify-center gap-1 bg-destructive text-destructive-foreground rounded p-1 hover:bg-chart-1"
                        >
                          <MdCancel />
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
              {data.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center py-6 text-gray-500 dark:text-gray-400"
                  >
                    No rentals found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
