import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Star, Clock, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

export default function Movies() {
  const movies = [
    {
      id: 1,
      title: "Cosmic Adventure",
      rating: 8.5,
      duration: "2h 15m",
      genre: "Sci-Fi",
      poster: "https://images.unsplash.com/photo-1489599577372-f637dda7ece4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      showtimes: ["2:00 PM", "5:30 PM", "8:45 PM"],
      description: "An epic journey through space and time"
    },
    {
      id: 2,
      title: "Mystery Manor",
      rating: 7.8,
      duration: "1h 45m",
      genre: "Thriller",
      poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      showtimes: ["3:15 PM", "6:00 PM", "9:15 PM"],
      description: "A thrilling mystery in an old mansion"
    },
    {
      id: 3,
      title: "Comedy Central",
      rating: 7.2,
      duration: "1h 30m",
      genre: "Comedy",
      poster: "https://images.unsplash.com/photo-1489599577372-f637dda7ece4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      showtimes: ["1:30 PM", "4:45 PM", "7:30 PM", "10:00 PM"],
      description: "Laugh out loud with this hilarious comedy"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Search Header */}
      <div 
        className="bg-cover bg-center py-16"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1489599577372-f637dda7ece4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`
        }}
      >
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-white text-center mb-8">Now Showing</h1>
          <Card className="max-w-2xl mx-auto bg-white/95 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="movie">Movie</Label>
                  <Input id="movie" placeholder="Search movies..." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cinema">Cinema</Label>
                  <Input id="cinema" placeholder="Select cinema" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input id="date" type="date" />
                </div>
              </div>
              <Button className="w-full mt-4 bg-purple-600 hover:bg-purple-700">
                Find Showtimes
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Movie Results */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold">Current Movies</h2>
          <p className="text-muted-foreground">{movies.length} movies showing</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {movies.map((movie) => (
            <Card key={movie.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img 
                  src={movie.poster} 
                  alt={movie.title}
                  className="w-full h-64 object-cover"
                />
                <Badge className="absolute top-4 right-4 bg-purple-600">
                  {movie.genre}
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-lg">{movie.title}</CardTitle>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                    <span>{movie.rating}/10</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>{movie.duration}</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{movie.description}</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm">Showtimes Today:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {movie.showtimes.map((time, index) => (
                      <Button 
                        key={index} 
                        variant="outline" 
                        size="sm"
                        className="text-xs"
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                  <Button className="w-full bg-purple-600 hover:bg-purple-700" asChild>
                    <Link to={`/movies/${movie.id}`}>View Details</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
