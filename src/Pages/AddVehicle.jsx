import { MdLuggage } from "react-icons/md";
import { MdOutlineDescription } from "react-icons/md";
import { MdOutlineEventAvailable } from "react-icons/md";
import { BiWind } from "react-icons/bi";
import { TbManualGearbox } from "react-icons/tb";
import { IoLogoModelS } from "react-icons/io";
import { SiBmw } from "react-icons/si";
import { GiCarDoor } from "react-icons/gi";
import { BiCategoryAlt } from "react-icons/bi";
import { BiLoaderAlt } from "react-icons/bi";
import { useEffect, useState } from "react";
import {
  FiUpload,
  FiCalendar,
  FiDollarSign,
  FiUsers,
  FiPlus,
} from "react-icons/fi";
import { FaTimes } from "react-icons/fa";
import { useApi } from "../context/useApi";
import Sidebar from "../components/Sidebar";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Header from "../components/Header";

export default function AddVehicle() {
  const { create, createLoading, error, getAll } = useApi();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    year: "",
    description: "",
    rental_price_per_day: "",
    availability_status: "1",
    photo_url: [],
    category_id: "",
    doors: "",
    luggage_capacity: "",
    passenger_capacity: "",
    transmission: "manual",
    air_conditioning: true,
  });

  const [category, setCategory] = useState([]);
  const [imagePreview, setImagePreview] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const result = await getAll("categories");
      setCategory(result);
    };
    fetchData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const urls = files.map((file) => URL.createObjectURL(file));
    setImagePreview([...imagePreview, ...urls]);
    setFormData({ ...formData, photo_url: [...formData.photo_url, ...files] });
  };

  const removeImage = (index) => {
    const newPreviews = [...imagePreview];
    const newFiles = [...formData.photo_url];
    newPreviews.splice(index, 1);
    newFiles.splice(index, 1);
    setImagePreview(newPreviews);
    setFormData({ ...formData, photo_url: newFiles });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formDataToSend = new FormData();
    for (const key in formData) {
      if (key === "photo_url") {
        formData.photo_url.forEach((file) => {
          formDataToSend.append("photo_url[]", file);
        });
      } else if (key === "air_conditioning") {
        formDataToSend.append(
          "air_conditioning",
          formData.air_conditioning ? 1 : 0
        );
      } else {
        formDataToSend.append(key, formData[key]);
      }
    }

    const response = await create("vehicules", formDataToSend);
    if (response.message) {
      toast.success(response.message);
      setFormData({
        brand: "",
        model: "",
        year: "",
        description: "",
        rental_price_per_day: "",
        availability_status: "1",
        photo_url: [],
        category_id: "",
        doors: "",
        luggage_capacity: "",
        passenger_capacity: "",
        transmission: "manual",
        air_conditioning: true,
      });
      setImagePreview([]);
      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1">
        {/* Header */}
        <Header setSidebarOpen={setSidebarOpen} />

        {/* Main Form */}
        <main className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <p className="text-gray-600 mb-6">
            Add a new Vehicle to your listing. Fill out the form below to get
            started.
          </p>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Vehicle Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Brand */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <SiBmw className="inline w-4 h-4 mr-1" /> Brand
                  </label>
                  <input
                    type="text"
                    name="brand"
                    value={formData.brand}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="e.g. BMW"
                  />
                  {error && error.brand && (
                    <p className="text-red-500 text-xs mt-1"> {error.brand} </p>
                  )}
                </div>

                {/* Model */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <IoLogoModelS className="inline w-4 h-4 mr-1" /> Model
                  </label>
                  <input
                    type="text"
                    name="model"
                    value={formData.model}
                    onChange={handleInputChange}
                    placeholder="e.g. X5"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  {error && error.model && (
                    <p className="text-red-500 text-xs mt-1"> {error.model} </p>
                  )}
                </div>

                {/* Year */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FiCalendar className="inline w-4 h-4 mr-1" />
                    Year
                  </label>
                  <input
                    type="number"
                    name="year"
                    value={formData.year}
                    onChange={handleInputChange}
                    placeholder="e.g. 2022"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  {error && error.year && (
                    <p className="text-red-500 text-xs mt-1"> {error.year} </p>
                  )}
                </div>

                {/* Price */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FiDollarSign className="inline w-4 h-4 mr-1" />
                    Rental Price / Day
                  </label>
                  <input
                    type="number"
                    name="rental_price_per_day"
                    value={formData.rental_price_per_day}
                    onChange={handleInputChange}
                    placeholder="e.g. 100"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  {error && error.rental_price_per_day && (
                    <p className="text-red-500 text-xs mt-1">
                      {error.rental_price_per_day}
                    </p>
                  )}
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <BiCategoryAlt className="inline w-4 h-4 mr-1" /> Category
                  </label>
                  <select
                    name="category_id"
                    value={formData.category_id}
                    onChange={handleInputChange}
                    className="w-full capitalize px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  >
                    <option value="">Select Category</option>
                    {category.map((cat) => (
                      <option
                        className="capitalize"
                        key={cat.id}
                        value={cat.id}
                      >
                        {cat.name}
                      </option>
                    ))}
                  </select>
                  {error && error.category_id && (
                    <p className="text-red-500 text-xs mt-1">
                      {error.category_id}
                    </p>
                  )}
                </div>

                {/* Doors */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <GiCarDoor className="inline w-4 h-4 mr-1" /> Doors
                  </label>
                  <input
                    type="number"
                    name="doors"
                    value={formData.doors}
                    onChange={handleInputChange}
                    placeholder="e.g. 4"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  {error && error.doors && (
                    <p className="text-red-500 text-xs mt-1">{error.doors}</p>
                  )}
                </div>

                {/* Passenger Capacity */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FiUsers className="inline w-4 h-4 mr-1" />
                    Passenger Capacity
                  </label>
                  <input
                    type="number"
                    name="passenger_capacity"
                    value={formData.passenger_capacity}
                    onChange={handleInputChange}
                    placeholder="e.g. 5"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  {error && error.passenger_capacity && (
                    <p className="text-red-500 text-xs mt-1">
                      {error.passenger_capacity}
                    </p>
                  )}
                </div>
                {/* luggage Capacity */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MdLuggage className="inline w-4 h-4 mr-1" />
                    Luggage Capacity (e.g. 200 liters)
                  </label>
                  <input
                    type="number"
                    name="luggage_capacity"
                    value={formData.luggage_capacity}
                    onChange={handleInputChange}
                    placeholder="e.g. 200"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  {error && error.luggage_capacity && (
                    <p className="text-red-500 text-xs mt-1">
                      {error.luggage_capacity}
                    </p>
                  )}
                </div>

                {/* Transmission */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <TbManualGearbox className="inline w-4 h-4 mr-1" />{" "}
                    Transmission
                  </label>
                  <select
                    name="transmission"
                    value={formData.transmission}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="manual">Manual</option>
                    <option value="automatic">Automatic</option>
                  </select>
                </div>
                {/* Availability Status */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MdOutlineEventAvailable className="inline w-4 h-4 mr-1" />{" "}
                    Availability Status
                  </label>
                  <select
                    name="availability_status"
                    value={formData.availability_status}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="1">Available</option>
                    <option value="0">Unavailable</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MdOutlineDescription className="inline w-4 h-4 mr-1" />{" "}
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Enter description"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  ></textarea>
                  {error && error.description && (
                    <p className="text-red-500 text-xs mt-1">
                      {" "}
                      {error.description}{" "}
                    </p>
                  )}
                </div>

                {/* Air Condition */}
                <div className="flex items-center space-x-2 mt-6">
                  <input
                    type="checkbox"
                    name="air_conditioning"
                    id="air_condition"
                    checked={formData.air_conditioning}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-[#FF385C] border-gray-300 rounded"
                  />
                  <label
                    htmlFor="air_condition"
                    className="text-sm font-medium text-gray-700"
                  >
                    <BiWind className="inline w-4 h-4 mr-1" /> Air Condition
                  </label>
                </div>
              </div>
            </div>

            {/* Photos */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Photos
              </h2>

              <div className="mb-6">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <FiUpload className="w-8 h-8 mb-4 text-gray-500" />
                    <p className="mb-2 text-sm text-gray-500">
                      <span className="font-semibold">Click to upload</span>
                    </p>
                    <p className="text-xs text-gray-500">
                      Webp, PNG, JPG or JPEG (MAX. 10MB)
                    </p>
                  </div>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
                {error && error.photo_url && (
                  <p className="text-red-500 text-xs mt-1">
                    {" "}
                    {error.photo_url}{" "}
                  </p>
                )}
              </div>

              {imagePreview.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {imagePreview.map((preview, index) => (
                    <div key={index} className="relative">
                      <img
                        src={preview || "/placeholder.svg"}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-24 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
                      >
                        <FaTimes className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Submit */}
            <div className="flex justify-center md:justify-end space-x-4">
              <Link
                to={"/dashboard"}
                className="px-6 py-3 border border-secondary rounded-lg text-foreground hover:text-background hover:bg-secondary"
              >
                Cancel
              </Link>
              <button
                type="submit"
                className="px-2 py-2 bg-primary text-white rounded-lg hover:bg-secondary flex items-center"
              >
                {createLoading ? (
                  <BiLoaderAlt className="animate-spin w-5 h-5 mr-2" />
                ) : (
                  <FiPlus className="w-5 h-5 mr-2" />
                )}
                Publish Vehicle
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
