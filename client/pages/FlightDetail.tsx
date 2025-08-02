import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronLeft, Plane, Clock, Luggage, Utensils, Wifi, Car } from "lucide-react";

export default function FlightDetail() {
  const { id } = useParams();
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [selectedClass, setSelectedClass] = useState("economy");

  const flight = {
    id: 1,
    airline: "Sky Airlines",
    flightNumber: "SA 1234",
    from: "New York (JFK)",
    to: "Los Angeles (LAX)",
    departure: "08:30 AM",
    arrival: "11:45 AM",
    duration: "5h 15m",
    aircraft: "Boeing 737-800",
    services: [
      { icon: Wifi, name: "Free WiFi", included: true },
      { icon: Utensils, name: "Meal Service", included: true },
      { icon: Luggage, name: "Checked Bag", included: false, price: 35 },
      { icon: Car, name: "Priority Boarding", included: false, price: 25 }
    ],
    classes: [
      {
        type: "economy",
        name: "Economy",
        price: 299,
        features: ["Standard seat", "Meal included", "Carry-on bag"],
        seats: "Available"
      },
      {
        type: "premium",
        name: "Premium Economy", 
        price: 449,
        features: ["Extra legroom", "Priority boarding", "Premium meal", "2 checked bags"],
        seats: "Available"
      },
      {
        type: "business",
        name: "Business Class",
        price: 899,
        features: ["Lie-flat seats", "Lounge access", "Gourmet dining", "Priority everything"],
        seats: "Limited"
      }
    ]
  };

  // Generate seat map
  const generateSeatMap = () => {
    const rows = selectedClass === "business" ? 8 : selectedClass === "premium" ? 12 : 25;
    const seatsPerRow = selectedClass === "business" ? 4 : 6;
    const seats = [];
    
    for (let row = 1; row <= rows; row++) {
      const rowSeats = [];
      const letters = selectedClass === "business" ? ['A', 'B', 'E', 'F'] : ['A', 'B', 'C', 'D', 'E', 'F'];
      
      for (let i = 0; i < seatsPerRow; i++) {
        const seatId = `${row}${letters[i]}`;
        const isOccupied = Math.random() < 0.3; // 30% chance of being occupied
        const isPremium = (selectedClass === "economy" && (row <= 3 || letters[i] === 'A' || letters[i] === 'F'));
        
        rowSeats.push({
          id: seatId,
          isOccupied,
          isPremium,
          isSelected: selectedSeats.includes(seatId)
        });
      }
      seats.push(rowSeats);
    }
    return seats;
  };

  const seatMap = generateSeatMap();

  const toggleSeat = (seatId: string) => {
    setSelectedSeats(prev => 
      prev.includes(seatId) 
        ? prev.filter(id => id !== seatId)
        : [...prev, seatId]
    );
  };

  const getSeatPrice = (seat: any) => {
    if (selectedClass === "business") return 0;
    if (selectedClass === "premium") return 0;
    return seat.isPremium ? 35 : 0;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button variant="outline" asChild className="mb-6">
          <Link to="/travel">
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Flights
          </Link>
        </Button>

        {/* Flight Header */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-center">
              <div>
                <h1 className="text-2xl font-bold mb-2">{flight.airline}</h1>
                <p className="text-muted-foreground">{flight.flightNumber} • {flight.aircraft}</p>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <p className="text-2xl font-bold">{flight.departure}</p>
                  <p className="text-sm text-muted-foreground">{flight.from}</p>
                </div>
                <div className="flex-1 flex items-center">
                  <div className="w-full border-t border-gray-300 relative">
                    <Plane className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-1 w-6 h-6 text-blue-600" />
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
                <Badge>Non-stop</Badge>
              </div>
              
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Starting from</p>
                <p className="text-3xl font-bold text-blue-600">${flight.classes[0].price}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs value={selectedClass} onValueChange={setSelectedClass} className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="economy">Economy</TabsTrigger>
                <TabsTrigger value="premium">Premium</TabsTrigger>
                <TabsTrigger value="business">Business</TabsTrigger>
              </TabsList>

              {flight.classes.map((classType) => (
                <TabsContent key={classType.type} value={classType.type}>
                  <Card className="mb-6">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle>{classType.name}</CardTitle>
                          <p className="text-muted-foreground">{classType.seats}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-blue-600">${classType.price}</p>
                          <p className="text-sm text-muted-foreground">per person</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {classType.features.map((feature, index) => (
                          <Badge key={index} variant="secondary">{feature}</Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Seat Map */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Select Your Seats</CardTitle>
                      <div className="flex items-center space-x-6 text-sm">
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 bg-gray-200 rounded"></div>
                          <span>Available</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 bg-blue-600 rounded"></div>
                          <span>Selected</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 bg-red-500 rounded"></div>
                          <span>Occupied</span>
                        </div>
                        {selectedClass === "economy" && (
                          <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 bg-yellow-400 rounded"></div>
                            <span>Premium (+$35)</span>
                          </div>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 max-h-96 overflow-y-auto">
                        {seatMap.map((row, rowIndex) => (
                          <div key={rowIndex} className="flex items-center justify-center space-x-2">
                            <span className="w-8 text-sm text-muted-foreground text-center">
                              {rowIndex + 1}
                            </span>
                            {row.map((seat, seatIndex) => (
                              <div key={seat.id} className="flex">
                                <button
                                  onClick={() => !seat.isOccupied && toggleSeat(seat.id)}
                                  disabled={seat.isOccupied}
                                  className={`w-8 h-8 rounded text-xs font-medium transition-colors ${
                                    seat.isOccupied
                                      ? 'bg-red-500 text-white cursor-not-allowed'
                                      : seat.isSelected
                                      ? 'bg-blue-600 text-white'
                                      : seat.isPremium && selectedClass === "economy"
                                      ? 'bg-yellow-400 text-black hover:bg-yellow-500'
                                      : 'bg-gray-200 hover:bg-gray-300'
                                  }`}
                                >
                                  {seat.id}
                                </button>
                                {seatIndex === 2 && selectedClass !== "business" && (
                                  <div className="w-4"></div>
                                )}
                                {seatIndex === 1 && selectedClass === "business" && (
                                  <div className="w-8"></div>
                                )}
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>

            {/* Services */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Flight Services</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {flight.services.map((service, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <service.icon className="w-5 h-5 text-blue-600" />
                        <span>{service.name}</span>
                      </div>
                      {service.included ? (
                        <Badge variant="secondary">Included</Badge>
                      ) : (
                        <Badge>+${service.price}</Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Flight Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Flight:</span>
                    <span className="font-medium">{flight.flightNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Class:</span>
                    <span className="capitalize">{selectedClass}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Passengers:</span>
                    <span>1</span>
                  </div>
                  {selectedSeats.length > 0 && (
                    <div className="flex justify-between">
                      <span>Seats:</span>
                      <span>{selectedSeats.join(", ")}</span>
                    </div>
                  )}
                </div>

                <div className="border-t pt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Base fare:</span>
                    <span>${flight.classes.find(c => c.type === selectedClass)?.price}</span>
                  </div>
                  {selectedSeats.some(seatId => {
                    const row = parseInt(seatId);
                    const letter = seatId.slice(-1);
                    return selectedClass === "economy" && (row <= 3 || letter === 'A' || letter === 'F');
                  }) && (
                    <div className="flex justify-between text-blue-600">
                      <span>Seat selection:</span>
                      <span>+$35</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Taxes & fees:</span>
                    <span>$89</span>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span className="text-blue-600">
                      ${(flight.classes.find(c => c.type === selectedClass)?.price || 0) + 89 + 
                        (selectedSeats.some(seatId => {
                          const row = parseInt(seatId);
                          const letter = seatId.slice(-1);
                          return selectedClass === "economy" && (row <= 3 || letter === 'A' || letter === 'F');
                        }) ? 35 : 0)}
                    </span>
                  </div>
                </div>

                <Button 
                  className="w-full" 
                  disabled={selectedSeats.length === 0}
                  asChild={selectedSeats.length > 0}
                >
                  {selectedSeats.length > 0 ? (
                    <Link to={`/travel/${id}/booking`}>
                      Continue to Booking
                    </Link>
                  ) : (
                    "Select Seats to Continue"
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
