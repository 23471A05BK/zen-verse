import { useState } from "react";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Plane, Clock, Star, Wifi, Utensils, Filter, SortAsc } from "lucide-react";
import { Link } from "react-router-dom";

export default function Travel() {
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [sortBy, setSortBy] = useState("price");
  const [filters, setFilters] = useState({
    airline: "",
    stops: "any",
    departure: "any",
    class: "any"
  });

  const airlines = ["All Airlines", "Sky Airlines", "Ocean Air", "Cloud Express", "Swift Wings", "Blue Sky", "Golden Eagle", "Silver Bird", "Thunder Jet", "Phoenix Air"];
  
  const generateFlights = () => {
    const routes = [
      { from: "New York (JFK)", to: "Los Angeles (LAX)", duration: "5h 15m" },
      { from: "New York (JFK)", to: "Miami (MIA)", duration: "3h 45m" },
      { from: "New York (JFK)", to: "Chicago (ORD)", duration: "2h 30m" },
      { from: "Los Angeles (LAX)", to: "San Francisco (SFO)", duration: "1h 25m" },
      { from: "Chicago (ORD)", to: "Denver (DEN)", duration: "2h 15m" },
      { from: "Miami (MIA)", to: "Orlando (MCO)", duration: "1h 10m" },
      { from: "Boston (BOS)", to: "Washington (DCA)", duration: "1h 30m" },
      { from: "Seattle (SEA)", to: "Portland (PDX)", duration: "1h 15m" },
      { from: "Dallas (DFW)", to: "Houston (IAH)", duration: "1h 20m" },
      { from: "Phoenix (PHX)", to: "Las Vegas (LAS)", duration: "1h 35m" },
      { from: "Atlanta (ATL)", to: "Nashville (BNA)", duration: "1h 25m" },
      { from: "Detroit (DTW)", to: "Cleveland (CLE)", duration: "1h 10m" },
      { from: "Philadelphia (PHL)", to: "Pittsburgh (PIT)", duration: "1h 45m" },
      { from: "San Diego (SAN)", to: "Sacramento (SMF)", duration: "1h 40m" },
      { from: "Tampa (TPA)", to: "Jacksonville (JAX)", duration: "1h 15m" }
    ];

    const flights = [];
    let flightId = 1;

    for (let i = 0; i < 60; i++) {
      const route = routes[Math.floor(Math.random() * routes.length)];
      const airline = airlines[Math.floor(Math.random() * (airlines.length - 1)) + 1];
      const hours = Math.floor(Math.random() * 24);
      const minutes = Math.floor(Math.random() * 4) * 15;
      const departureTime = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
      
      const arrivalHour = (hours + parseInt(route.duration.split('h')[0]) + (minutes + parseInt(route.duration.split('h')[1].split('m')[0]) >= 60 ? 1 : 0)) % 24;
      const arrivalMinute = (minutes + parseInt(route.duration.split('h')[1].split('m')[0])) % 60;
      const arrivalTime = `${arrivalHour.toString().padStart(2, '0')}:${arrivalMinute.toString().padStart(2, '0')}`;

      const basePrice = 150 + Math.floor(Math.random() * 500);
      const stops = Math.random() < 0.6 ? "Non-stop" : Math.random() < 0.8 ? "1 stop" : "2+ stops";
      const stopsPenalty = stops === "Non-stop" ? 0 : stops === "1 stop" ? 50 : 100;
      
      flights.push({
        id: flightId++,
        airline,
        flightNumber: `${airline.split(' ')[0].toUpperCase().slice(0, 2)} ${Math.floor(Math.random() * 9000) + 1000}`,
        from: route.from,
        to: route.to,
        departure: departureTime,
        arrival: arrivalTime,
        duration: route.duration,
        price: basePrice + stopsPenalty,
        stops,
        rating: (3.5 + Math.random() * 1.5).toFixed(1),
        wifi: Math.random() < 0.7,
        meals: Math.random() < 0.8,
        class: Math.random() < 0.6 ? "Economy" : Math.random() < 0.8 ? "Premium Economy" : "Business",
        aircraft: ["Boeing 737", "Airbus A320", "Boeing 777", "Airbus A330"][Math.floor(Math.random() * 4)]
      });
    }

    return flights.sort((a, b) => {
      switch (sortBy) {
        case "price": return a.price - b.price;
        case "duration": return parseFloat(a.duration) - parseFloat(b.duration);
        case "departure": return a.departure.localeCompare(b.departure);
        case "rating": return parseFloat(b.rating) - parseFloat(a.rating);
        default: return 0;
      }
    });
  };

  const flights = generateFlights();

  const filteredFlights = flights.filter(flight => {
    if (flight.price < priceRange[0] || flight.price > priceRange[1]) return false;
    if (filters.airline && filters.airline !== "All Airlines" && flight.airline !== filters.airline) return false;
    if (filters.stops !== "any" && flight.stops !== filters.stops) return false;
    if (filters.class !== "any" && flight.class !== filters.class) return false;
    
    if (filters.departure !== "any") {
      const hour = parseInt(flight.departure.split(':')[0]);
      switch (filters.departure) {
        case "morning": if (hour < 6 || hour >= 12) return false; break;
        case "afternoon": if (hour < 12 || hour >= 18) return false; break;
        case "evening": if (hour < 18 || hour >= 24) return false; break;
        case "night": if (hour >= 6) return false; break;
      }
    }
    
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Enhanced Search Header */}
      <div 
        className="bg-cover bg-center py-16"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`
        }}
      >
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-white text-center mb-8">Book Your Next Adventure with Stay Hub</h1>
          <Card className="max-w-6xl mx-auto bg-white/95 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
                <div className="space-y-2">
                  <Label htmlFor="from">From</Label>
                  <Input id="from" placeholder="Departure city" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="to">To</Label>
                  <Input id="to" placeholder="Destination" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="departure">Departure</Label>
                  <Input id="departure" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="return">Return</Label>
                  <Input id="return" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="passengers">Passengers</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="1 Passenger" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 Passenger</SelectItem>
                      <SelectItem value="2">2 Passengers</SelectItem>
                      <SelectItem value="3">3 Passengers</SelectItem>
                      <SelectItem value="4">4+ Passengers</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button className="w-full bg-green-600 hover:bg-green-700">
                Search {filteredFlights.length} Available Flights
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Filters and Results */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Advanced Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Filter className="w-5 h-5 mr-2" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Price Range */}
                <div>
                  <Label className="text-sm font-medium">Price Range</Label>
                  <div className="mt-2">
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={2000}
                      min={0}
                      step={50}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground mt-1">
                      <span>${priceRange[0]}</span>
                      <span>${priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Airline */}
                <div>
                  <Label className="text-sm font-medium">Airline</Label>
                  <Select value={filters.airline} onValueChange={(value) => setFilters({...filters, airline: value})}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="All Airlines" />
                    </SelectTrigger>
                    <SelectContent>
                      {airlines.map(airline => (
                        <SelectItem key={airline} value={airline}>{airline}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Stops */}
                <div>
                  <Label className="text-sm font-medium">Stops</Label>
                  <Select value={filters.stops} onValueChange={(value) => setFilters({...filters, stops: value})}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any stops</SelectItem>
                      <SelectItem value="Non-stop">Non-stop only</SelectItem>
                      <SelectItem value="1 stop">1 stop</SelectItem>
                      <SelectItem value="2+ stops">2+ stops</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Departure Time */}
                <div>
                  <Label className="text-sm font-medium">Departure Time</Label>
                  <Select value={filters.departure} onValueChange={(value) => setFilters({...filters, departure: value})}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any time</SelectItem>
                      <SelectItem value="morning">Morning (6AM-12PM)</SelectItem>
                      <SelectItem value="afternoon">Afternoon (12PM-6PM)</SelectItem>
                      <SelectItem value="evening">Evening (6PM-12AM)</SelectItem>
                      <SelectItem value="night">Night (12AM-6AM)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Class */}
                <div>
                  <Label className="text-sm font-medium">Class</Label>
                  <Select value={filters.class} onValueChange={(value) => setFilters({...filters, class: value})}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any class</SelectItem>
                      <SelectItem value="Economy">Economy</SelectItem>
                      <SelectItem value="Premium Economy">Premium Economy</SelectItem>
                      <SelectItem value="Business">Business</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Flight Results */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-bold">Available Flights</h2>
                <p className="text-muted-foreground">{filteredFlights.length} flights found</p>
              </div>
              <div className="flex items-center space-x-2">
                <SortAsc className="w-4 h-4" />
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="price">Price (Low to High)</SelectItem>
                    <SelectItem value="duration">Duration</SelectItem>
                    <SelectItem value="departure">Departure Time</SelectItem>
                    <SelectItem value="rating">Rating</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="space-y-4">
              {filteredFlights.map((flight) => (
                <Card key={flight.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-center">
                      <div>
                        <h3 className="font-semibold text-lg">{flight.airline}</h3>
                        <p className="text-sm text-muted-foreground">{flight.flightNumber}</p>
                        <div className="flex items-center mt-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                          <span className="text-sm">{flight.rating}</span>
                        </div>
                        <Badge variant="secondary" className="mt-1">{flight.stops}</Badge>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <p className="text-2xl font-bold">{flight.departure}</p>
                          <p className="text-sm text-muted-foreground">{flight.from}</p>
                        </div>
                        <div className="flex-1 flex items-center">
                          <div className="w-full border-t border-gray-300 relative">
                            <Plane className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-1 w-6 h-6 text-green-600" />
                          </div>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold">{flight.arrival}</p>
                          <p className="text-sm text-muted-foreground">{flight.to}</p>
                        </div>
                      </div>
                      
                      <div className="text-center">
                        <div className="flex items-center justify-center text-muted-foreground mb-1">
                          <Clock className="w-4 h-4 mr-1" />
                          <span>{flight.duration}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{flight.aircraft}</p>
                        <Badge variant="outline" className="mt-1">{flight.class}</Badge>
                      </div>

                      <div className="text-center">
                        <div className="flex justify-center space-x-2 mb-2">
                          {flight.wifi && <Wifi className="w-4 h-4 text-blue-600" title="WiFi Available" />}
                          {flight.meals && <Utensils className="w-4 h-4 text-green-600" title="Meals Included" />}
                        </div>
                      </div>
                      
                      <div className="text-center">
                        <p className="text-3xl font-bold text-green-600">${flight.price}</p>
                        <p className="text-sm text-muted-foreground">per person</p>
                        <Button className="w-full mt-2" asChild>
                          <Link to={`/travel/${flight.id}`}>Select Flight</Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
