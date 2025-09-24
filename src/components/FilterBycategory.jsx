import { AiFillLeftCircle, AiFillRightCircle } from "react-icons/ai";
import { MdLuggage, MdReduceCapacity } from "react-icons/md";
import { FiWind } from "react-icons/fi";
import { TbManualGearbox } from "react-icons/tb";
import { GiCarDoor } from "react-icons/gi";
import { useState, useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import CarBookingModal from "./CarBookingModal";
import { useApi } from "../context/useApi";
import CardSkeleton from "./CardSkeleton";

export default function FilterByCategory() {
  const { getAll, loading } = useApi();
  const [selectedCar, setSelectedCar] = useState(null);
  const [data, setData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("");

  const swiperRef = useRef(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  // state to toggle description
  const [expandedCar, setExpandedCar] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const resCategories = await getAll("categories");
      setCategories(resCategories);

      const resCars = await getAll("vehicule/filter");
      setData(resCars);
    };
    fetchData();
  }, []);

  const filterCategory = async (categoryId) => {
    setActiveCategory(categoryId);
    const res = await getAll("vehicule/filter", categoryId);
    setData(res);
  };

  if (loading) {
    return <CardSkeleton />;
  }

  return (
    <section className="py-20 bg-card" id="vehicules">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-4">Our fleet</h2>
        <p className="mb-8">
          All Our Vehicles are available for rent in Marrakech
        </p>

        {/* Category Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <button
            className={`px-4 py-2 rounded-full border transition ${
              activeCategory === ""
                ? "bg-primary text-white"
                : "bg-white text-gray-700 border-gray-300"
            }`}
            onClick={() => filterCategory("")}
          >
            All
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`px-4 py-2 rounded-full border transition ${
                activeCategory === cat.id
                  ? "bg-primary text-white"
                  : "bg-white text-gray-700 border-gray-300"
              }`}
              onClick={() => filterCategory(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Main Slider Navigation */}
        {data.length > 3 && (
          <div className="flex justify-end gap-3 mb-6">
            <button
              disabled={isBeginning}
              onClick={() => swiperRef.current?.slidePrev()}
            >
              <AiFillLeftCircle
                className={`w-10 h-10 ${
                  isBeginning
                    ? "text-gray-300 cursor-not-allowed"
                    : "text-gray-700 hover:text-primary"
                }`}
              />
            </button>
            <button
              disabled={isEnd}
              onClick={() => swiperRef.current?.slideNext()}
            >
              <AiFillRightCircle
                className={`w-10 h-10 ${
                  isEnd
                    ? "text-gray-300 cursor-not-allowed"
                    : "text-gray-700 hover:text-primary"
                }`}
              />
            </button>
          </div>
        )}

        <Swiper
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          onSlideChange={(swiper) => {
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          spaceBetween={20}
          grabCursor={true}
          modules={[Navigation, Pagination]}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {data.map((car) => {
            const isExpanded = expandedCar === car.id;

            return (
              <SwiperSlide key={car.id}>
                {/* Car Card */}
                <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition duration-300 relative">
                  {/* Car images slider */}
                  <Swiper
                    spaceBetween={10}
                    pagination={{ clickable: true }}
                    modules={[Pagination]}
                    slidesPerView={1}
                    className="w-full h-44 relative"
                  >
                    {car.vehiculephoto?.map((img) => (
                      <SwiperSlide key={img.id}>
                        <img
                          src={img.photo_url}
                          alt={`${car.model}`}
                          className="w-full h-44 object-cover"
                        />
                      </SwiperSlide>
                    ))}
                  </Swiper>

                  {/* Card content */}
                  <div className="p-5 text-start">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-lg font-bold mb-1">
                        {car.brand} {car.model} {car.year}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {car.rental_price_per_day} MAD/day
                      </p>
                    </div>
                    <p className="text-sm text-primary font-medium mb-4">
                      {car.category.name}
                    </p>

                    {/* Specifications */}
                    {car.specifications?.map((item, index) => (
                      <div key={index} className="grid grid-cols-2 gap-2 mb-4">
                        <span className="flex items-center gap-2 text-xs bg-gray-100 rounded-full px-3 py-1 font-medium text-gray-700">
                          <GiCarDoor /> Doors {item.doors}
                        </span>
                        <span className="flex items-center gap-2 text-xs bg-gray-100 rounded-full px-3 py-1 font-medium text-gray-700">
                          <MdReduceCapacity /> Passenger Capacity{" "}
                          {item.passenger_capacity}
                        </span>
                        <span className="flex items-center gap-2 text-xs bg-gray-100 rounded-full px-3 py-1 font-medium text-gray-700">
                          <FiWind /> Air Conditioning{" "}
                          {item.air_conditioning === 1 ? "Yes" : "No"}
                        </span>
                        <span className="flex items-center gap-2 text-xs bg-gray-100 rounded-full px-3 py-1 font-medium text-gray-700">
                          <MdLuggage /> Luggage Capacity {item.luggage_capacity}
                        </span>
                        <span className="flex items-center gap-2 text-xs bg-gray-100 rounded-full px-3 py-1 font-medium text-gray-700">
                          <TbManualGearbox /> Transmission {item.transmission}
                        </span>
                      </div>
                    ))}

                    {/* Description with See More */}
                    <div className="text-gray-600 text-sm mb-4">
                      {isExpanded
                        ? car.description
                        : car.description?.slice(0, 100)}
                      {car.description?.length > 100 && (
                        <button
                          onClick={() =>
                            setExpandedCar(isExpanded ? null : car.id)
                          }
                          className="ml-2 text-primary font-medium hover:underline"
                        >
                          {isExpanded ? "See less" : "See more"}
                        </button>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex justify-between items-center">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          car.availability_status === "1"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {car.availability_status === "0"
                          ? "Rented"
                          : "Available"}
                      </span>

                      <button
                        onClick={() => setSelectedCar(car)}
                        disabled={car.availability_status !== "1"}
                        className={`text-xs px-4 py-2 rounded-lg shadow transition ${
                          car.availability_status === "1"
                            ? "bg-primary text-white hover:bg-primary/90"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>

      {/* Modal */}
      {selectedCar && (
        <CarBookingModal
          car={selectedCar}
          isOpen={!!selectedCar}
          onClose={() => setSelectedCar(null)}
        />
      )}
    </section>
  );
}
