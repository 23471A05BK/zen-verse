import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ChevronLeft, CreditCard, Shield, Gift, Car, Utensils, Dumbbell, Calendar, Users, MapPin, Clock } from "lucide-react";

export default function HotelBooking() {
  const { id } = useParams();
  const [step, setStep] = useState(1);
  const [guestInfo, setGuestInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequests: ""
  });
  const [addOns, setAddOns] = useState({
    breakfast: false,
    parking: false,
    spa: false,
    earlyCheckin: false,
    lateCheckout: false,
    airportTransfer: false
  });
  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardName: ""
  });

  const hotel = {
    name: "Grand Hotel Paradise",
    location: "Miami Beach, FL",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  };

  const booking = {
    room: "Ocean View Suite",
    checkIn: "2024-02-15",
    checkOut: "2024-02-18",
    guests: 2,
    nights: 3,
    roomPrice: 399,
    taxes: 89,
    fees: 25
  };

  const addOnOptions = [
    { id: "breakfast", name: "Daily Breakfast", price: 45, icon: Utensils, description: "Continental breakfast for 2 guests" },
    { id: "parking", name: "Valet Parking", price: 35, icon: Car, description: "Daily valet parking service" },
    { id: "spa", name: "Spa Package", price: 150, icon: Gift, description: "Couples massage and spa access" },
    { id: "earlyCheckin", name: "Early Check-in", price: 50, icon: Clock, description: "Check-in from 12:00 PM" },
    { id: "lateCheckout", name: "Late Check-out", price: 75, icon: Clock, description: "Check-out until 3:00 PM" },
    { id: "airportTransfer", name: "Airport Transfer", price: 80, icon: Car, description: "Round-trip airport transportation" }
  ];

  const calculateTotal = () => {
    const roomTotal = booking.roomPrice * booking.nights;
    const addOnTotal = addOnOptions.reduce((total, addon) => {
      return addOns[addon.id as keyof typeof addOns] ? total + addon.price : total;
    }, 0);
    return roomTotal + booking.taxes + booking.fees + addOnTotal;
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Guest Information</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="firstName">First Name</Label>
          <Input
            id="firstName"
            value={guestInfo.firstName}
            onChange={(e) => setGuestInfo({...guestInfo, firstName: e.target.value})}
            placeholder="John"
          />
        </div>
        <div>
          <Label htmlFor="lastName">Last Name</Label>
          <Input
            id="lastName"
            value={guestInfo.lastName}
            onChange={(e) => setGuestInfo({...guestInfo, lastName: e.target.value})}
            placeholder="Doe"
          />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={guestInfo.email}
            onChange={(e) => setGuestInfo({...guestInfo, email: e.target.value})}
            placeholder="john@example.com"
          />
        </div>
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            value={guestInfo.phone}
            onChange={(e) => setGuestInfo({...guestInfo, phone: e.target.value})}
            placeholder="+1 (555) 123-4567"
          />
        </div>
      </div>
      <div>
        <Label htmlFor="specialRequests">Special Requests (Optional)</Label>
        <Textarea
          id="specialRequests"
          value={guestInfo.specialRequests}
          onChange={(e) => setGuestInfo({...guestInfo, specialRequests: e.target.value})}
          placeholder="Any special requests or preferences..."
          className="mt-2"
        />
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Enhance Your Stay</h2>
      <p className="text-muted-foreground">Add optional services to make your stay even more memorable</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addOnOptions.map((addon) => (
          <Card key={addon.id} className={`cursor-pointer transition-all ${addOns[addon.id as keyof typeof addOns] ? 'ring-2 ring-blue-600 bg-blue-50' : ''}`}>
            <CardContent className="p-4">
              <div className="flex items-start space-x-4">
                <Checkbox
                  checked={addOns[addon.id as keyof typeof addOns]}
                  onCheckedChange={(checked) => setAddOns({...addOns, [addon.id]: checked})}
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <addon.icon className="w-5 h-5 text-blue-600" />
                    <h3 className="font-semibold">{addon.name}</h3>
                    <Badge variant="secondary">${addon.price}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{addon.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Payment Information</h2>
      <div className="grid grid-cols-1 gap-4">
        <div>
          <Label htmlFor="cardName">Cardholder Name</Label>
          <Input
            id="cardName"
            value={paymentInfo.cardName}
            onChange={(e) => setPaymentInfo({...paymentInfo, cardName: e.target.value})}
            placeholder="John Doe"
          />
        </div>
        <div>
          <Label htmlFor="cardNumber">Card Number</Label>
          <div className="relative">
            <CreditCard className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              id="cardNumber"
              value={paymentInfo.cardNumber}
              onChange={(e) => setPaymentInfo({...paymentInfo, cardNumber: e.target.value})}
              placeholder="1234 5678 9012 3456"
              className="pl-10"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="expiryDate">Expiry Date</Label>
            <Input
              id="expiryDate"
              value={paymentInfo.expiryDate}
              onChange={(e) => setPaymentInfo({...paymentInfo, expiryDate: e.target.value})}
              placeholder="MM/YY"
            />
          </div>
          <div>
            <Label htmlFor="cvv">CVV</Label>
            <Input
              id="cvv"
              value={paymentInfo.cvv}
              onChange={(e) => setPaymentInfo({...paymentInfo, cvv: e.target.value})}
              placeholder="123"
            />
          </div>
        </div>
      </div>
      <div className="flex items-center space-x-2 p-4 bg-green-50 rounded-lg">
        <Shield className="w-5 h-5 text-green-600" />
        <span className="text-sm text-green-700">Your payment information is secured with 256-bit SSL encryption</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button variant="outline" asChild className="mb-6">
          <Link to={`/hotels/${id}`}>
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Hotel Details
          </Link>
        </Button>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((stepNum) => (
              <div key={stepNum} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                  step >= stepNum ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {stepNum}
                </div>
                {stepNum < 3 && <div className={`w-16 h-1 ${step > stepNum ? 'bg-blue-600' : 'bg-gray-200'}`} />}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              <Button 
                variant="outline" 
                onClick={() => setStep(step - 1)}
                disabled={step === 1}
              >
                Previous
              </Button>
              <Button 
                onClick={() => step < 3 ? setStep(step + 1) : alert('Booking confirmed!')}
              >
                {step === 3 ? 'Complete Booking' : 'Next'}
              </Button>
            </div>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Hotel Info */}
                <div className="flex items-center space-x-3">
                  <img src={hotel.image} alt={hotel.name} className="w-16 h-16 rounded-lg object-cover" />
                  <div>
                    <h3 className="font-semibold">{hotel.name}</h3>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="w-3 h-3 mr-1" />
                      {hotel.location}
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Booking Details */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Room:</span>
                    <span className="font-medium">{booking.room}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Check-in:</span>
                    <span>{booking.checkIn}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Check-out:</span>
                    <span>{booking.checkOut}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Guests:</span>
                    <span>{booking.guests}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Nights:</span>
                    <span>{booking.nights}</span>
                  </div>
                </div>

                <Separator />

                {/* Price Breakdown */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Room ({booking.nights} nights)</span>
                    <span>${booking.roomPrice * booking.nights}</span>
                  </div>
                  
                  {/* Add-ons */}
                  {addOnOptions.map((addon) => 
                    addOns[addon.id as keyof typeof addOns] && (
                      <div key={addon.id} className="flex justify-between text-blue-600">
                        <span>{addon.name}</span>
                        <span>+${addon.price}</span>
                      </div>
                    )
                  )}
                  
                  <div className="flex justify-between">
                    <span>Taxes & Fees</span>
                    <span>${booking.taxes + booking.fees}</span>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-blue-600">${calculateTotal()}</span>
                </div>

                {/* Security Badge */}
                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                  <Shield className="w-4 h-4" />
                  <span>Secure booking guaranteed</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
