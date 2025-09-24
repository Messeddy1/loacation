import { MdCarRental, MdCancel } from "react-icons/md";
import { GiConfirmed } from "react-icons/gi";
import { FiCalendar, FiMail, FiPhone } from "react-icons/fi";
import { IoCarSportOutline } from "react-icons/io5";
import { useEffect, useState } from "react";
import { useApi } from "../context/useApi";
import TableLoader from "../components/TableLoader";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import toast from "react-hot-toast";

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
    return <TableLoader columns={7} rows={6} title="Rentals Loading..." />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <Header setSidebarOpen={setSidebarOpen} />
      <main className="max-w-6xl mx-auto mt-6 sm:mt-12 px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl font-bold mb-6 flex items-center gap-2">
          <MdCarRental className="text-rose-500" /> Rentals List ({data.length})
        </h2>

        <div className="overflow-x-auto bg-card rounded-md shadow">
          <table className="min-w-full bg-card text-card-foreground rounded-lg shadow-sm">
            <thead className="bg-primary text-primary-foreground">
              <tr>
                <th className="px-4 py-3 text-left">Customer</th>
                <th className="px-4 py-3 text-left">Contact</th>
                <th className="px-4 py-3 text-left">Rental Dates</th>
                <th className="px-4 py-3 text-left">Days</th>
                <th className="px-4 py-3 text-left">Total Price</th>
                <th className="px-4 py-3 text-left">Vehicle</th>
                <th className="px-4 py-3 text-left">Status / Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.length > 0 ? (
                data.map((rental, idx) => (
                  <tr
                    key={rental.id}
                    className={`odd:bg-muted/40 even:bg-muted hover:bg-accent transition`}
                  >
                    {/* Customer */}
                    <td className="px-4 py-3 text-xs font-medium">
                      {rental.full_name}
                    </td>

                    {/* Contact */}
                    <td className="px-4 py-3 text-xs text-gray-600">
                      <div className="flex flex-col gap-1">
                        <span className="flex items-center gap-1">
                          <FiMail /> {rental.email}
                        </span>
                        <span className="flex items-center gap-1">
                          <FiPhone /> {rental.phone}
                        </span>
                      </div>
                    </td>

                    {/* Rental Dates */}
                    <td className="px-4 py-3 text-sm text-gray-600">
                      <div className="flex flex-col gap-1">
                        <span className="flex items-center gap-1">
                          <FiCalendar />{" "}
                          {new Date(
                            rental.rental_start_date
                          ).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <FiCalendar />{" "}
                          {new Date(
                            rental.rental_end_date
                          ).toLocaleDateString()}
                        </span>
                      </div>
                    </td>

                    {/* Days */}
                    <td className="px-4 py-3 text-sm text-center">
                      <span className="bg-gray-100 px-2 py-1 flex gap-x-1 rounded-md font-medium">
                        <span>
                          {Math.ceil(
                            (new Date(rental.rental_end_date) -
                              new Date(rental.rental_start_date)) /
                              (1000 * 60 * 60 * 24)
                          )}{" "}
                        </span>
                        <span> days</span>
                      </span>
                    </td>

                    {/* Total Price */}
                    <td className="px-4 py-3 text-sm font-semibold text-rose-500">
                      {rental.total_price} MAD
                    </td>

                    {/* Vehicle */}
                    <td className="px-4 py-3 text-sm">
                      <div className="flex flex-col gap-1">
                        <span className="flex items-center gap-1">
                          <IoCarSportOutline className="text-blue-500" />{" "}
                          {rental.vehicule?.brand} {rental.vehicule?.model} (
                          {rental.vehicule?.year})
                        </span>
                        <span className="text-xs text-gray-500">
                          {rental.vehicule?.availability_status === "1"
                            ? "Available"
                            : "Rented"}{" "}
                          - {rental.vehicule?.rental_price_per_day} MAD/day
                        </span>
                      </div>
                    </td>

                    {/* Status / Actions */}
                    <td className="px-4 py-3 flex gap-2">
                      {rental.confirmation === 1 ? (
                        <span className="flex items-center gap-1 bg-green-100 text-green-600 px-3 py-1 rounded-full font-medium">
                          <GiConfirmed /> Confirmed
                        </span>
                      ) : rental.confirmation === 0 ? (
                        <span className="flex items-center gap-1 bg-red-100 text-red-600 px-3 py-1 rounded-full font-medium">
                          <MdCancel /> Cancelled
                        </span>
                      ) : (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleConfirmation(rental.id)}
                            className="flex items-center gap-1 bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700 transition"
                          >
                            <GiConfirmed /> Confirm
                          </button>
                          <button
                            onClick={() => handleCanceled(rental.id)}
                            className="flex items-center gap-1 bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-700 transition"
                          >
                            <MdCancel /> Cancel
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-6 text-gray-500">
                    No rentals found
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
