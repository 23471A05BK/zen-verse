import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Star, MapPin, Wifi, Car, Coffee, Utensils, Dumbbell, Waves, Heart, Share, ChevronLeft, ChevronRight, Calendar, Users } from "lucide-react";

export default function HotelDetail() {
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null);

  const hotel = {
    id: 1,
    name: "Grand Hotel Paradise",
    location: "Miami Beach, FL",
    rating: 4.8,
    reviews: 1247,
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    description: "Experience luxury at its finest at Grand Hotel Paradise, where every detail is crafted to perfection. Located on the pristine shores of Miami Beach, our hotel offers unparalleled ocean views, world-class amenities, and exceptional service.",
    amenities: [
      { icon: Wifi, name: "Free WiFi", description: "High-speed internet throughout the property" },
      { icon: Waves, name: "Private Beach", description: "Exclusive access to pristine beachfront" },
      { icon: Car, name: "Valet Parking", description: "Complimentary valet parking service" },
      { icon: Utensils, name: "3 Restaurants", description: "Fine dining and casual options" },
      { icon: Dumbbell, name: "Fitness Center", description: "24/7 state-of-the-art gym" },
      { icon: Coffee, name: "Room Service", description: "24/7 in-room dining service" }
    ],
    rooms: [
      {
        id: 1,
        type: "Ocean View Suite",
        size: "650 sq ft",
        beds: "1 King Bed",
        capacity: "2 Guests",
        price: 399,
        features: ["Ocean View", "Balcony", "Mini Bar", "Marble Bathroom"],
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 2,
        type: "Deluxe Room",
        size: "450 sq ft",
        beds: "1 Queen Bed",
        capacity: "2 Guests", 
        price: 299,
        features: ["City View", "Work Desk", "Mini Fridge", "Premium Linens"],
        image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 3,
        type: "Presidential Suite",
        size: "1200 sq ft",
        beds: "1 King Bed + Living Area",
        capacity: "4 Guests",
        price: 799,
        features: ["Panoramic Ocean View", "Private Terrace", "Butler Service", "Jacuzzi"],
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      }
    ],
    reviews: [
      {
        id: 1,
        name: "Sarah Johnson",
        rating: 5,
        date: "2 days ago",
        comment: "Absolutely stunning hotel! The ocean view from our suite was breathtaking. Staff was incredibly friendly and helpful."
      },
      {
        id: 2,
        name: "Michael Chen",
        rating: 4,
        date: "1 week ago", 
        comment: "Great location and beautiful facilities. The beach access was amazing. Only minor issue was the WiFi speed in some areas."
      },
      {
        id: 3,
        name: "Emily Davis",
        rating: 5,
        date: "2 weeks ago",
        comment: "Perfect for our anniversary! The presidential suite exceeded our expectations. Will definitely be back!"
      }
    ]
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % hotel.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + hotel.images.length) % hotel.images.length);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Back Button */}
      <div className="container mx-auto px-4 py-4">
        <Button variant="outline" asChild>
          <Link to="/hotels">
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Hotels
          </Link>
        </Button>
      </div>

      {/* Image Gallery */}
      <div className="container mx-auto px-4 mb-8">
        <div className="relative">
          <div className="relative h-96 md:h-[500px] rounded-xl overflow-hidden">
            <img 
              src={hotel.images[currentImageIndex]} 
              alt={hotel.name}
              className="w-full h-full object-cover"
            />
            <Button 
              variant="secondary" 
              size="icon"
              className="absolute left-4 top-1/2 transform -translate-y-1/2"
              onClick={prevImage}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button 
              variant="secondary" 
              size="icon"
              className="absolute right-4 top-1/2 transform -translate-y-1/2"
              onClick={nextImage}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
            <div className="absolute top-4 right-4 flex space-x-2">
              <Button variant="secondary" size="icon">
                <Heart className="w-4 h-4" />
              </Button>
              <Button variant="secondary" size="icon">
                <Share className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <div className="flex justify-center mt-4 space-x-2">
            {hotel.images.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full ${currentImageIndex === index ? 'bg-blue-600' : 'bg-gray-300'}`}
                onClick={() => setCurrentImageIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Hotel Info */}
      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {/* Header Info */}
          <div className="mb-8">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-3xl font-bold mb-2">{hotel.name}</h1>
                <div className="flex items-center text-muted-foreground mb-2">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span>{hotel.location}</span>
                </div>
                <div className="flex items-center">
                  <div className="flex items-center mr-4">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                    <span className="font-semibold">{hotel.rating}</span>
                  </div>
                  <span className="text-muted-foreground">({hotel.reviews} reviews)</span>
                </div>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed">{hotel.description}</p>
          </div>

          {/* Tabs Content */}
          <Tabs defaultValue="rooms" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="rooms">Rooms</TabsTrigger>
              <TabsTrigger value="amenities">Amenities</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>
            
            <TabsContent value="rooms" className="space-y-6">
              {hotel.rooms.map((room) => (
                <Card key={room.id} className={`${selectedRoom === room.id ? 'ring-2 ring-blue-600' : ''}`}>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <img 
                          src={room.image} 
                          alt={room.type}
                          className="w-full h-48 object-cover rounded-lg"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-xl font-semibold mb-2">{room.type}</h3>
                            <div className="space-y-1 text-sm text-muted-foreground">
                              <p>{room.size} • {room.beds} • {room.capacity}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-blue-600">${room.price}</p>
                            <p className="text-sm text-muted-foreground">per night</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {room.features.map((feature, index) => (
                            <Badge key={index} variant="secondary">{feature}</Badge>
                          ))}
                        </div>
                        <Button 
                          className="w-full"
                          onClick={() => setSelectedRoom(room.id)}
                          variant={selectedRoom === room.id ? "default" : "outline"}
                        >
                          {selectedRoom === room.id ? "Selected" : "Select Room"}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="amenities">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {hotel.amenities.map((amenity, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <amenity.icon className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-2">{amenity.name}</h3>
                          <p className="text-muted-foreground text-sm">{amenity.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="reviews">
              <div className="space-y-6">
                {hotel.reviews.map((review) => (
                  <Card key={review.id}>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="font-semibold">{review.name}</h4>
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

        {/* Booking Sidebar */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Book Your Stay</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Check-in</label>
                  <input type="date" className="w-full border rounded-lg p-2 mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">Check-out</label>
                  <input type="date" className="w-full border rounded-lg p-2 mt-1" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Guests</label>
                <select className="w-full border rounded-lg p-2 mt-1">
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4 Guests</option>
                </select>
              </div>
              {selectedRoom && (
                <div className="border-t pt-4">
                  <div className="flex justify-between mb-2">
                    <span>Room type:</span>
                    <span className="font-medium">{hotel.rooms.find(r => r.id === selectedRoom)?.type}</span>
                  </div>
                  <div className="flex justify-between mb-4">
                    <span>Price per night:</span>
                    <span className="font-bold text-blue-600">${hotel.rooms.find(r => r.id === selectedRoom)?.price}</span>
                  </div>
                </div>
              )}
              <Button 
                className="w-full" 
                disabled={!selectedRoom}
                asChild={!!selectedRoom}
              >
                {selectedRoom ? (
                  <Link to={`/hotels/${id}/booking`}>
                    Continue to Booking
                  </Link>
                ) : (
                  "Select a Room"
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
