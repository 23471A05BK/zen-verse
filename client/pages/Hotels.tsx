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
import { Star, MapPin, Wifi, Car, Coffee, Utensils, Dumbbell, Waves, Filter, SortAsc, Heart } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hotels() {
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [sortBy, setSortBy] = useState("price");
  const [filters, setFilters] = useState({
    starRating: "any",
    amenities: [] as string[],
    hotelType: "any",
    location: "any"
  });

  const locations = ["All Locations", "Miami Beach", "Manhattan", "Beverly Hills", "Napa Valley", "Aspen", "Key West", "Charleston", "Savannah", "San Francisco"];
  const amenityOptions = ["Free WiFi", "Pool", "Spa", "Gym", "Restaurant", "Bar", "Pet Friendly", "Business Center", "Concierge", "Room Service"];

  const generateHotels = () => {
    const hotelTypes = ["Luxury Resort", "Boutique Hotel", "Business Hotel", "Beach Resort", "Mountain Lodge", "City Hotel", "Spa Resort", "Historic Hotel"];
    const locations = ["Miami Beach, FL", "Manhattan, NY", "Beverly Hills, CA", "Napa Valley, CA", "Aspen, CO", "Key West, FL", "Charleston, SC", "Savannah, GA", "San Francisco, CA", "Las Vegas, NV"];
    
    const hotels = [];
    
    for (let i = 1; i <= 60; i++) {
      const location = locations[Math.floor(Math.random() * locations.length)];
      const hotelType = hotelTypes[Math.floor(Math.random() * hotelTypes.length)];
      const starRating = Math.floor(Math.random() * 2) + 4; // 4-5 stars
      const rating = (3.5 + Math.random() * 1.5).toFixed(1);
      const reviewCount = Math.floor(Math.random() * 2000) + 100;
      const basePrice = 100 + Math.floor(Math.random() * 800);
      
      const possibleAmenities = ["Free WiFi", "Pool", "Spa", "Gym", "Restaurant", "Bar", "Pet Friendly", "Business Center", "Concierge", "Room Service", "Valet Parking", "Beach Access", "Airport Shuttle"];
      const amenities = possibleAmenities.sort(() => 0.5 - Math.random()).slice(0, Math.floor(Math.random() * 6) + 4);
      
      const images = [
        `https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80&sig=${i}`,
        `https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80&sig=${i}`,
        `https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80&sig=${i}`,
        `https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80&sig=${i}`,
        `https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80&sig=${i}`
      ];
      
      const hotelNames = [
        "Grand Paradise Resort", "Ocean View Hotel", "Mountain Peak Lodge", "Sunset Beach Resort", "City Center Plaza",
        "Royal Gardens Hotel", "Seaside Retreat", "Urban Luxury Suites", "Coastal Breeze Inn", "Metropolitan Tower",
        "Harbor View Resort", "Golden Gate Hotel", "Skyline Suites", "Beachfront Paradise", "Downtown Elite",
        "Oceanfront Oasis", "Hillside Haven", "Waterfront Escape", "Premier Palace", "Scenic Vista Resort",
        "Luxury Bay Hotel", "Crystal Clear Resort", "Majestic Mountain Inn", "Elegant City Hotel", "Tranquil Spa Resort"
      ];
      
      hotels.push({
        id: i,
        name: `${hotelNames[i % hotelNames.length]} ${Math.floor(i/hotelNames.length) > 0 ? Math.floor(i/hotelNames.length) + 1 : ''}`.trim(),
        location,
        starRating,
        rating: parseFloat(rating),
        reviewCount,
        price: basePrice,
        image: images[Math.floor(Math.random() * images.length)],
        amenities,
        hotelType,
        isPopular: Math.random() < 0.3,
        isBestValue: Math.random() < 0.2,
        discount: Math.random() < 0.4 ? Math.floor(Math.random() * 30) + 10 : null
      });
    }
    
    return hotels.sort((a, b) => {
      switch (sortBy) {
        case "price": return a.price - b.price;
        case "rating": return b.rating - a.rating;
        case "popularity": return b.reviewCount - a.reviewCount;
        case "stars": return b.starRating - a.starRating;
        default: return 0;
      }
    });
  };

  const hotels = generateHotels();

  const filteredHotels = hotels.filter(hotel => {
    if (hotel.price < priceRange[0] || hotel.price > priceRange[1]) return false;
    if (filters.starRating !== "any" && hotel.starRating !== parseInt(filters.starRating)) return false;
    if (filters.location !== "any" && filters.location !== "All Locations" && !hotel.location.includes(filters.location)) return false;
    if (filters.hotelType !== "any" && hotel.hotelType !== filters.hotelType) return false;
    if (filters.amenities.length > 0 && !filters.amenities.every(amenity => hotel.amenities.includes(amenity))) return false;
    return true;
  });

  const toggleAmenityFilter = (amenity: string) => {
    setFilters(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Enhanced Search Header */}
      <div 
        className="bg-cover bg-center py-16"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`
        }}
      >
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-white text-center mb-8">Find Your Perfect Stay with Stay Hub</h1>
          <Card className="max-w-6xl mx-auto bg-white/95 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="destination">Destination</Label>
                  <Input id="destination" placeholder="Where to?" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="checkin">Check-in</Label>
                  <Input id="checkin" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="checkout">Check-out</Label>
                  <Input id="checkout" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guests">Guests</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="2 guests" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 Guest</SelectItem>
                      <SelectItem value="2">2 Guests</SelectItem>
                      <SelectItem value="3">3 Guests</SelectItem>
                      <SelectItem value="4">4+ Guests</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rooms">Rooms</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="1 room" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 Room</SelectItem>
                      <SelectItem value="2">2 Rooms</SelectItem>
                      <SelectItem value="3">3 Rooms</SelectItem>
                      <SelectItem value="4">4+ Rooms</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700">
                Search {filteredHotels.length} Available Hotels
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
                  <Label className="text-sm font-medium">Price Range (per night)</Label>
                  <div className="mt-2">
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={1000}
                      min={0}
                      step={25}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground mt-1">
                      <span>${priceRange[0]}</span>
                      <span>${priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Star Rating */}
                <div>
                  <Label className="text-sm font-medium">Star Rating</Label>
                  <Select value={filters.starRating} onValueChange={(value) => setFilters({...filters, starRating: value})}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any rating</SelectItem>
                      <SelectItem value="5">5 Stars</SelectItem>
                      <SelectItem value="4">4 Stars</SelectItem>
                      <SelectItem value="3">3 Stars</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Location */}
                <div>
                  <Label className="text-sm font-medium">Location</Label>
                  <Select value={filters.location} onValueChange={(value) => setFilters({...filters, location: value})}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {locations.map(location => (
                        <SelectItem key={location} value={location}>{location}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Hotel Type */}
                <div>
                  <Label className="text-sm font-medium">Hotel Type</Label>
                  <Select value={filters.hotelType} onValueChange={(value) => setFilters({...filters, hotelType: value})}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any type</SelectItem>
                      <SelectItem value="Luxury Resort">Luxury Resort</SelectItem>
                      <SelectItem value="Boutique Hotel">Boutique Hotel</SelectItem>
                      <SelectItem value="Business Hotel">Business Hotel</SelectItem>
                      <SelectItem value="Beach Resort">Beach Resort</SelectItem>
                      <SelectItem value="Mountain Lodge">Mountain Lodge</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Amenities */}
                <div>
                  <Label className="text-sm font-medium">Amenities</Label>
                  <div className="mt-2 space-y-2">
                    {amenityOptions.map(amenity => (
                      <div key={amenity} className="flex items-center space-x-2">
                        <Checkbox
                          id={amenity}
                          checked={filters.amenities.includes(amenity)}
                          onCheckedChange={() => toggleAmenityFilter(amenity)}
                        />
                        <Label htmlFor={amenity} className="text-sm">{amenity}</Label>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Hotel Results */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-bold">Available Hotels</h2>
                <p className="text-muted-foreground">{filteredHotels.length} properties found</p>
              </div>
              <div className="flex items-center space-x-2">
                <SortAsc className="w-4 h-4" />
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="price">Price (Low to High)</SelectItem>
                    <SelectItem value="rating">Guest Rating</SelectItem>
                    <SelectItem value="popularity">Popularity</SelectItem>
                    <SelectItem value="stars">Star Rating</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {filteredHotels.map((hotel) => (
                <Card key={hotel.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <img 
                      src={hotel.image} 
                      alt={hotel.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4 flex flex-col space-y-2">
                      {hotel.isPopular && <Badge className="bg-red-500">Popular</Badge>}
                      {hotel.isBestValue && <Badge className="bg-green-500">Best Value</Badge>}
                      {hotel.discount && <Badge className="bg-orange-500">{hotel.discount}% OFF</Badge>}
                    </div>
                    <div className="absolute top-4 right-4 flex space-x-2">
                      <Button variant="secondary" size="icon" className="w-8 h-8">
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="absolute bottom-4 right-4">
                      <Badge className="bg-blue-600 text-lg font-bold px-3 py-1">
                        ${hotel.discount ? Math.round(hotel.price * (100 - hotel.discount) / 100) : hotel.price}
                        {hotel.discount && <span className="line-through text-xs ml-1">${hotel.price}</span>}
                        <span className="text-xs">/night</span>
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg line-clamp-1">{hotel.name}</h3>
                        <div className="flex items-center text-muted-foreground mt-1">
                          <MapPin className="w-4 h-4 mr-1" />
                          <span className="text-sm">{hotel.location}</span>
                        </div>
                        <div className="flex items-center mt-1">
                          <div className="flex">
                            {[...Array(hotel.starRating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                          <Badge variant="outline" className="ml-2 text-xs">{hotel.hotelType}</Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                          <span className="font-semibold">{hotel.rating}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">({hotel.reviewCount} reviews)</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {hotel.amenities.slice(0, 4).map((amenity, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">{amenity}</Badge>
                      ))}
                      {hotel.amenities.length > 4 && (
                        <Badge variant="secondary" className="text-xs">+{hotel.amenities.length - 4} more</Badge>
                      )}
                    </div>
                    
                    <Button className="w-full" asChild>
                      <Link to={`/hotels/${hotel.id}`}>View Details & Book</Link>
                    </Button>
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
