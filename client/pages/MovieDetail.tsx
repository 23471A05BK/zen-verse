import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronLeft, Star, Clock, Calendar, Users, Play, Volume2 } from "lucide-react";

export default function MovieDetail() {
  const { id } = useParams();
  const [selectedShowtime, setSelectedShowtime] = useState<string | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [selectedTicketTypes, setSelectedTicketTypes] = useState({
    adult: 2,
    child: 0,
    senior: 0
  });

  const movie = {
    id: 1,
    title: "Cosmic Adventure",
    rating: 8.5,
    duration: "2h 15m",
    genre: ["Sci-Fi", "Adventure", "Action"],
    director: "Christopher Nolan",
    cast: ["John Smith", "Emma Watson", "Michael Johnson"],
    releaseDate: "2024-02-10",
    description: "An epic journey through space and time as humanity's last hope ventures into the unknown to save Earth from certain destruction. With stunning visuals and mind-bending concepts, this is cinema at its finest.",
    poster: "https://images.unsplash.com/photo-1489599577372-f637dda7ece4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    trailer: "https://example.com/trailer",
    showtimes: [
      { time: "2:00 PM", type: "Standard", price: { adult: 15, child: 10, senior: 12 } },
      { time: "5:30 PM", type: "IMAX", price: { adult: 22, child: 16, senior: 18 } },
      { time: "8:45 PM", type: "Standard", price: { adult: 15, child: 10, senior: 12 } },
      { time: "10:30 PM", type: "IMAX", price: { adult: 22, child: 16, senior: 18 } }
    ],
    reviews: [
      {
        id: 1,
        user: "MovieBuff2024",
        rating: 5,
        comment: "Absolutely incredible! The visuals are stunning and the story is captivating from start to finish.",
        date: "2024-02-12"
      },
      {
        id: 2,
        user: "CinemaLover",
        rating: 4,
        comment: "Great movie with excellent acting. The IMAX experience is definitely worth the extra cost.",
        date: "2024-02-11"
      }
    ]
  };

  // Generate theater seating
  const generateSeating = () => {
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
    const seatsPerRow = 14;
    const seats = [];

    for (let rowIndex = 0; rowIndex < rows.length; rowIndex++) {
      const row = rows[rowIndex];
      const rowSeats = [];
      
      for (let seatNum = 1; seatNum <= seatsPerRow; seatNum++) {
        const seatId = `${row}${seatNum}`;
        const isOccupied = Math.random() < 0.25; // 25% chance of being occupied
        const isPremium = rowIndex >= 3 && rowIndex <= 6 && seatNum >= 5 && seatNum <= 10; // Middle rows, center seats
        
        rowSeats.push({
          id: seatId,
          isOccupied,
          isPremium,
          isSelected: selectedSeats.includes(seatId),
          row: rowIndex,
          seat: seatNum
        });
      }
      seats.push(rowSeats);
    }
    return seats;
  };

  const theaterSeats = generateSeating();

  const toggleSeat = (seatId: string) => {
    const totalTickets = selectedTicketTypes.adult + selectedTicketTypes.child + selectedTicketTypes.senior;
    
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(prev => prev.filter(id => id !== seatId));
    } else if (selectedSeats.length < totalTickets) {
      setSelectedSeats(prev => [...prev, seatId]);
    }
  };

  const getSeatPrice = (seat: any) => {
    const showtime = movie.showtimes.find(s => s.time === selectedShowtime);
    if (!showtime) return 0;
    
    const basePrice = showtime.price.adult;
    return seat.isPremium ? basePrice + 5 : basePrice;
  };

  const calculateTotal = () => {
    if (!selectedShowtime) return 0;
    
    const showtime = movie.showtimes.find(s => s.time === selectedShowtime);
    if (!showtime) return 0;

    let total = 0;
    total += selectedTicketTypes.adult * showtime.price.adult;
    total += selectedTicketTypes.child * showtime.price.child;
    total += selectedTicketTypes.senior * showtime.price.senior;

    // Add premium seat charges
    const premiumSeats = selectedSeats.filter(seatId => {
      const row = seatId.charCodeAt(0) - 65; // Convert A-J to 0-9
      const seatNum = parseInt(seatId.slice(1));
      return row >= 3 && row <= 6 && seatNum >= 5 && seatNum <= 10;
    });
    total += premiumSeats.length * 5;

    return total;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button variant="outline" asChild className="mb-6">
          <Link to="/movies">
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Movies
          </Link>
        </Button>

        {/* Movie Header */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div>
            <img 
              src={movie.poster} 
              alt={movie.title}
              className="w-full rounded-lg shadow-lg"
            />
          </div>
          <div className="lg:col-span-2">
            <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400 mr-1" />
                <span className="font-semibold">{movie.rating}/10</span>
              </div>
              <div className="flex items-center text-muted-foreground">
                <Clock className="w-4 h-4 mr-1" />
                <span>{movie.duration}</span>
              </div>
              <div className="flex items-center text-muted-foreground">
                <Calendar className="w-4 h-4 mr-1" />
                <span>{movie.releaseDate}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              {movie.genre.map((g, index) => (
                <Badge key={index} variant="secondary">{g}</Badge>
              ))}
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">{movie.description}</p>
            <div className="space-y-2 text-sm">
              <p><span className="font-semibold">Director:</span> {movie.director}</p>
              <p><span className="font-semibold">Cast:</span> {movie.cast.join(", ")}</p>
            </div>
            <div className="flex space-x-4 mt-6">
              <Button variant="outline">
                <Play className="w-4 h-4 mr-2" />
                Watch Trailer
              </Button>
              <Button variant="outline">
                <Volume2 className="w-4 h-4 mr-2" />
                Audio Description
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="showtimes" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="showtimes">Showtimes & Seats</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="showtimes" className="space-y-6">
                {/* Showtime Selection */}
                <Card>
                  <CardHeader>
                    <CardTitle>Select Showtime</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {movie.showtimes.map((showtime) => (
                        <Button
                          key={showtime.time}
                          variant={selectedShowtime === showtime.time ? "default" : "outline"}
                          onClick={() => setSelectedShowtime(showtime.time)}
                          className="flex flex-col h-auto py-3"
                        >
                          <span className="font-semibold">{showtime.time}</span>
                          <span className="text-xs">{showtime.type}</span>
                          <span className="text-xs">${showtime.price.adult}</span>
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Ticket Selection */}
                {selectedShowtime && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Select Tickets</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {Object.entries(selectedTicketTypes).map(([type, count]) => (
                          <div key={type} className="flex items-center justify-between">
                            <div>
                              <span className="font-medium capitalize">{type}</span>
                              <span className="text-sm text-muted-foreground ml-2">
                                ${movie.showtimes.find(s => s.time === selectedShowtime)?.price[type as keyof typeof movie.showtimes[0]['price']]}
                              </span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() => setSelectedTicketTypes(prev => ({
                                  ...prev,
                                  [type]: Math.max(0, prev[type as keyof typeof prev] - 1)
                                }))}
                              >
                                -
                              </Button>
                              <span className="w-8 text-center">{count}</span>
                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() => setSelectedTicketTypes(prev => ({
                                  ...prev,
                                  [type]: prev[type as keyof typeof prev] + 1
                                }))}
                              >
                                +
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Seat Selection */}
                {selectedShowtime && (selectedTicketTypes.adult + selectedTicketTypes.child + selectedTicketTypes.senior > 0) && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Select Your Seats</CardTitle>
                      <div className="flex items-center space-x-6 text-sm">
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 bg-gray-200 rounded"></div>
                          <span>Available</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 bg-purple-600 rounded"></div>
                          <span>Selected</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 bg-red-500 rounded"></div>
                          <span>Occupied</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 bg-yellow-400 rounded"></div>
                          <span>Premium (+$5)</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {/* Screen */}
                      <div className="mb-6">
                        <div className="w-full h-3 bg-gray-800 rounded-t-3xl mb-2"></div>
                        <p className="text-center text-sm text-muted-foreground">SCREEN</p>
                      </div>

                      {/* Seating Chart */}
                      <div className="space-y-2 max-h-80 overflow-y-auto">
                        {theaterSeats.map((row, rowIndex) => (
                          <div key={rowIndex} className="flex items-center justify-center space-x-1">
                            <span className="w-6 text-sm text-muted-foreground text-center font-medium">
                              {String.fromCharCode(65 + rowIndex)}
                            </span>
                            {row.map((seat) => (
                              <button
                                key={seat.id}
                                onClick={() => !seat.isOccupied && toggleSeat(seat.id)}
                                disabled={seat.isOccupied}
                                className={`w-6 h-6 rounded-t-lg text-xs font-medium transition-colors ${
                                  seat.isOccupied
                                    ? 'bg-red-500 cursor-not-allowed'
                                    : seat.isSelected
                                    ? 'bg-purple-600 text-white'
                                    : seat.isPremium
                                    ? 'bg-yellow-400 hover:bg-yellow-500'
                                    : 'bg-gray-200 hover:bg-gray-300'
                                }`}
                              >
                                {seat.seat}
                              </button>
                            ))}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="reviews">
                <div className="space-y-6">
                  {movie.reviews.map((review) => (
                    <Card key={review.id}>
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h4 className="font-semibold">{review.user}</h4>
                            <p className="text-sm text-muted-foreground">{review.date}</p>
                          </div>
                          <div className="flex items-center">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>
                        <p className="text-muted-foreground">{review.comment}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Movie:</span>
                    <span className="font-medium">{movie.title}</span>
                  </div>
                  {selectedShowtime && (
                    <>
                      <div className="flex justify-between">
                        <span>Showtime:</span>
                        <span>{selectedShowtime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Type:</span>
                        <span>{movie.showtimes.find(s => s.time === selectedShowtime)?.type}</span>
                      </div>
                    </>
                  )}
                  {selectedSeats.length > 0 && (
                    <div className="flex justify-between">
                      <span>Seats:</span>
                      <span>{selectedSeats.join(", ")}</span>
                    </div>
                  )}
                </div>

                {selectedShowtime && (
                  <div className="border-t pt-4 space-y-2 text-sm">
                    {selectedTicketTypes.adult > 0 && (
                      <div className="flex justify-between">
                        <span>Adult × {selectedTicketTypes.adult}:</span>
                        <span>${movie.showtimes.find(s => s.time === selectedShowtime)?.price.adult! * selectedTicketTypes.adult}</span>
                      </div>
                    )}
                    {selectedTicketTypes.child > 0 && (
                      <div className="flex justify-between">
                        <span>Child × {selectedTicketTypes.child}:</span>
                        <span>${movie.showtimes.find(s => s.time === selectedShowtime)?.price.child! * selectedTicketTypes.child}</span>
                      </div>
                    )}
                    {selectedTicketTypes.senior > 0 && (
                      <div className="flex justify-between">
                        <span>Senior × {selectedTicketTypes.senior}:</span>
                        <span>${movie.showtimes.find(s => s.time === selectedShowtime)?.price.senior! * selectedTicketTypes.senior}</span>
                      </div>
                    )}
                  </div>
                )}

                <div className="border-t pt-4">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span className="text-purple-600">${calculateTotal()}</span>
                  </div>
                </div>

                <Button 
                  className="w-full bg-purple-600 hover:bg-purple-700" 
                  disabled={!selectedShowtime || selectedSeats.length !== (selectedTicketTypes.adult + selectedTicketTypes.child + selectedTicketTypes.senior)}
                  asChild={selectedShowtime && selectedSeats.length === (selectedTicketTypes.adult + selectedTicketTypes.child + selectedTicketTypes.senior)}
                >
                  {selectedShowtime && selectedSeats.length === (selectedTicketTypes.adult + selectedTicketTypes.child + selectedTicketTypes.senior) ? (
                    <Link to={`/movies/${id}/booking`}>
                      Continue to Booking
                    </Link>
                  ) : (
                    "Select Showtime & Seats"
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
