import React from "react";
import { FaCar, FaClock, FaShieldAlt } from "react-icons/fa";

export default function Features() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Choose RentWheels?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're committed to providing exceptional service and premium
            vehicles for all your transportation needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 border rounded-lg hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaCar className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-semibold text-xl text-foreground">
              Premium Fleet
            </h3>
            <p className="text-muted-foreground">
              Choose from our extensive collection of well-maintained, premium
              vehicles.
            </p>
          </div>

          <div className="text-center p-6 border rounded-lg hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaShieldAlt className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-semibold text-xl text-foreground">
              Fully Insured
            </h3>
            <p className="text-muted-foreground">
              All our vehicles come with comprehensive insurance coverage for
              your peace of mind.
            </p>
          </div>

          <div className="text-center p-6 border rounded-lg hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaClock className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-semibold text-xl text-foreground">
              24/7 Support
            </h3>
            <p className="text-muted-foreground">
              Round-the-clock customer support to assist you whenever you need
              help.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
