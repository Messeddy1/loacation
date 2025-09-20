import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary/5 to-accent/5 py-20 flex-grow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="font-playfair text-4xl md:text-6xl font-bold text-foreground leading-tight">
              Premium Vehicle Rentals Made{" "}
              <span className="text-primary">Simple</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Experience the freedom of the road with our premium fleet of
              vehicles. From economy cars to luxury SUVs, we have the perfect
              ride for every journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#vehicules"
                className="flex items-center justify-center bg-primary text-white text-lg px-8 py-3 rounded-lg shadow hover:bg-primary/90 transition"
              >
                Browse Vehicles
                <FaArrowRight className="ml-2 h-5 w-5" />
              </a>
              <Link
                to="/"
                className="flex items-center justify-center border text-lg px-8 py-3 rounded-lg hover:bg-gray-100 transition"
              >
                Contact us
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src="/modern-luxury-car.png"
              alt="Premium rental vehicle"
              className="rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
