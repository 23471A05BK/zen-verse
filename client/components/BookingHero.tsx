import { Button } from "@/components/ui/button";
import { Film, Plane, Hotel } from "lucide-react";
import { Link } from "react-router-dom";

export default function BookingHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`
        }}
      />

      <div className="relative z-10 container mx-auto px-4 text-center">
        {/* Hero Content */}
        <div className="text-white mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Your Journey
            <span className="block bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              Starts Here
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-gray-200">
            Welcome to stayhub - Your ultimate destination for hotels, flights, and entertainment booking with comprehensive features and unbeatable prices
          </p>

          {/* Quick Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center max-w-2xl mx-auto">
            <Button asChild className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200">
              <Link to="/hotels">
                <Hotel className="w-6 h-6 mr-3" />
                Explore Hotels
              </Link>
            </Button>
            <Button asChild className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200">
              <Link to="/travel">
                <Plane className="w-6 h-6 mr-3" />
                Book Flights
              </Link>
            </Button>
            <Button asChild className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200">
              <Link to="/movies">
                <Film className="w-6 h-6 mr-3" />
                Movie Tickets
              </Link>
            </Button>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 text-white">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Hotel className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Best Hotels</h3>
            <p className="text-gray-300">Find and book the perfect stay with our curated selection of hotels worldwide</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plane className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Easy Travel</h3>
            <p className="text-gray-300">Book flights, plan trips, and explore destinations with our comprehensive travel tools</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Film className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Latest Movies</h3>
            <p className="text-gray-300">Book tickets for the latest blockbusters and enjoy premium cinema experiences</p>
          </div>
        </div>
      </div>
    </section>
  );
}
