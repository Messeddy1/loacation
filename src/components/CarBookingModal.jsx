import { useState, useEffect } from "react";
import {
  FiCalendar,
  FiTag,
  FiTruck,
  FiUser,
  FiMail,
  FiPhone,
} from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import { useApi } from "../context/useApi";
import toast, { LoaderIcon } from "react-hot-toast";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function CarBookingModal({ car, isOpen, onClose }) {
  const { create, createLoading, error } = useApi();
  const [totalprice, setTotalprice] = useState(0);

  const [rant, setRant] = useState({
    vehicule_id: car.id,
    full_name: "",
    email: "",
    phone: "",
    rental_start_date: "",
    rental_end_date: "",
  });

  const calculateDays = () => {
    if (!rant.rental_start_date || !rant.rental_end_date) return 0;
    const start = new Date(rant.rental_start_date);
    const end = new Date(rant.rental_end_date);
    const diff = (end - start) / (1000 * 60 * 60 * 24);
    return diff > 0 ? diff : 0;
  };

  const days = calculateDays();
  useEffect(() => {
    setTotalprice(days * car.rental_price_per_day);
  }, [days, car.rental_price_per_day]);
  console.log(totalprice);

  const inputOnchange = (e) => {
    const { name, value } = e.target;
    setRant((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await create("rentals", rant);
    toast.success(response.message);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed z-50 inset-0 bg-black/50 flex items-center justify-center px-2 sm:px-4">
      <div className="relative w-full max-w-md sm:max-w-xl bg-white rounded-xl shadow-lg p-4 sm:p-6 overflow-y-auto max-h-[90vh]">
        {/* Car Info */}
        <div className="text-center mb-6">
          {/* Car images slider */}
          <Swiper
            spaceBetween={10}
            pagination={{ clickable: true }}
            modules={[Pagination]}
            slidesPerView={1}
            className="w-full h-40 relative "
          >
            {car.vehiculephoto.map((img) => (
              <SwiperSlide key={img.id}>
                <img
                  src={img.photo_url}
                  alt={`${car.model}`}
                  className="w-full h-40 object-cover rounded-t-xl"
                />
              </SwiperSlide>
            ))}
          </Swiper>
          <h2 className="text-xl sm:text-2xl font-bold">
            {car.brand} {car.model}
          </h2>
          <p className="text-gray-500 flex justify-center items-center gap-2 text-sm sm:text-base">
            <FiTruck /> {car.category.name} | <FiCalendar /> {car.year}
          </p>
          <p className="text-gray-800 font-medium flex justify-center items-center gap-2 mt-2 text-sm sm:text-base">
            <FiTag /> {car.rental_price_per_day} MAD / day
          </p>
        </div>

        {/* Booking Form */}
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* User Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <label className="block text-gray-700 text-sm mb-1">
                Full Name
              </label>
              <FiUser className="absolute top-11 left-3 text-gray-400" />
              <input
                type="text"
                name="full_name"
                value={rant.full_name}
                onChange={inputOnchange}
                placeholder="Enter your full name"
                className="w-full border rounded-lg p-3 pl-10 focus:ring-2 focus:ring-rose-500 focus:outline-none shadow-sm"
              />
              {error && error.full_name && (
                <p className="text-red-500 mt-2 text-sm"> {error.full_name}</p>
              )}
            </div>
            <div className="relative">
              <label className="block text-gray-700 text-sm mb-1">Email</label>
              <FiMail className="absolute top-11 left-3 text-gray-400" />
              <input
                type="email"
                name="email"
                value={rant.email}
                onChange={inputOnchange}
                placeholder="Enter your email"
                className="w-full border rounded-lg p-3 pl-10 focus:ring-2 focus:ring-rose-500 focus:outline-none shadow-sm"
              />
              {error && error.email && (
                <p className="text-red-500 mt-2 text-sm"> {error.email}</p>
              )}
            </div>
            <div className="relative md:col-span-2">
              <label className="block text-gray-700 text-sm mb-1">
                Phone Number
              </label>
              <FiPhone className="absolute top-11 left-3 text-gray-400" />
              <input
                type="tel"
                name="phone"
                value={rant.phone}
                onChange={inputOnchange}
                placeholder="+212 600-000000"
                className="w-full border rounded-lg p-3 pl-10 focus:ring-2 focus:ring-rose-500 focus:outline-none shadow-sm"
              />
              {error && error.phone && (
                <p className="text-red-500 mt-2 text-sm"> {error.phone}</p>
              )}
            </div>
          </div>

          {/* Dates */}
          {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <label className="block text-gray-700 text-sm mb-1">
                Start Date
              </label>
              <FiCalendar className="absolute top-11 left-3 text-gray-400" />
              <input
                type="date"
                name="rental_start_date"
                value={rant.rental_start_date}
                onChange={inputOnchange}
                className="w-full border rounded-lg p-3 pl-10 focus:ring-2 focus:ring-rose-500 focus:outline-none shadow-sm"
              />

              {error && error.rental_start_date && (
                <p className="text-red-500 mt-2 text-sm">
                  {error.rental_start_date}
                </p>
              )}
            </div>
            <div className="relative">
              <label className="block text-gray-700 text-sm mb-1">
                End Date
              </label>
              <FiCalendar className="absolute top-11 left-3 text-gray-400" />
              <input
                type="date"
                value={rant.rental_end_date}
                name="rental_end_date"
                onChange={inputOnchange}
                className="w-full border rounded-lg p-3 pl-10 focus:ring-2 focus:ring-rose-500 focus:outline-none shadow-sm"
              />
              {error && error.rental_end_date && (
                <p className="text-red-500 mt-2 text-sm">
                  {error.rental_end_date}
                </p>
              )}
            </div>
          </div> */}
          {/* Dates */}
          {/* Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Start Date */}
            <div className="relative">
              <label className="block text-gray-700 text-sm mb-1">
                Start Date
              </label>
              <FiCalendar className="absolute top-11 left-3 text-gray-400" />
              <DatePicker
                selected={
                  rant.rental_start_date
                    ? new Date(rant.rental_start_date)
                    : null
                }
                onChange={(date) =>
                  setRant((prev) => ({ ...prev, rental_start_date: date }))
                }
                selectsStart
                startDate={
                  rant.rental_start_date
                    ? new Date(rant.rental_start_date)
                    : null
                }
                endDate={
                  rant.rental_end_date ? new Date(rant.rental_end_date) : null
                }
                minDate={new Date()} // <--- Start date cannot be before today
                placeholderText="Select start date"
                className="w-full border rounded-lg p-3 pl-10 focus:ring-2 focus:ring-rose-500 focus:outline-none shadow-sm"
              />
              {error && error.rental_start_date && (
                <p className="text-red-500 mt-2 text-sm">
                  {error.rental_start_date}
                </p>
              )}
            </div>

            {/* End Date */}
            <div className="relative">
              <label className="block text-gray-700 text-sm mb-1">
                End Date
              </label>
              <FiCalendar className="absolute top-11 left-3 text-gray-400" />
              <DatePicker
                selected={
                  rant.rental_end_date ? new Date(rant.rental_end_date) : null
                }
                onChange={(date) =>
                  setRant((prev) => ({ ...prev, rental_end_date: date }))
                }
                selectsEnd
                startDate={
                  rant.rental_start_date
                    ? new Date(rant.rental_start_date)
                    : null
                }
                endDate={
                  rant.rental_end_date ? new Date(rant.rental_end_date) : null
                }
                minDate={
                  rant.rental_start_date
                    ? new Date(rant.rental_start_date)
                    : new Date()
                }
                // <--- End date cannot be before start date
                placeholderText="Select end date"
                className="w-full border rounded-lg p-3 pl-10 focus:ring-2 focus:ring-rose-500 focus:outline-none shadow-sm"
              />
              {error && error.rental_end_date && (
                <p className="text-red-500 mt-2 text-sm">
                  {error.rental_end_date}
                </p>
              )}
            </div>
          </div>

          {/* Price Calculation */}
          <div className="bg-gray-100 p-4 rounded-xl text-center shadow-sm">
            <p className="text-gray-700 font-medium">
              {days > 0
                ? `Total: ${days} days × ${car.rental_price_per_day} = ${totalprice} MAD`
                : "Select valid dates to calculate price"}
            </p>
          </div>

          {/* Actions */}
          <div className="flex justify-between mt-4">
            <button
              onClick={onClose}
              type="button"
              className="px-5 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition shadow-sm"
            >
              Cancel
            </button>
            <button
              disabled={days <= 0 || createLoading}
              className={`px-6 py-2 rounded-lg text-white font-medium transition shadow-md ${
                days > 0
                  ? "bg-rose-500 hover:bg-rose-700"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              {createLoading ? (
                <LoaderIcon className="animate-spin h-6 w-6" />
              ) : (
                "Reserve Now"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
