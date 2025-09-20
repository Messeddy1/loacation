import React from "react";
import { FaArrowRight } from "react-icons/fa";

export default function CTA() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-6">
          Ready to Hit the Road?
        </h2>
        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
          Book your perfect vehicle today and experience the difference of
          premium car rental service.
        </p>
        <a
          href="#vehicules"
          className="inline-flex items-center bg-primary text-white text-lg px-8 py-3 rounded-lg shadow hover:bg-primary/90 transition"
        >
          Start Your Journey
          <FaArrowRight className="ml-2 h-5 w-5" />
        </a>
      </div>
    </section>
  );
}
