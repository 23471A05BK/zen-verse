import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { ChevronLeft, Plane, Shield, CreditCard, User, Luggage, Utensils, Wifi, Calendar, Clock, MapPin } from "lucide-react";

export default function FlightBooking() {
  const { id } = useParams();
  const [step, setStep] = useState(1);
  const [passengers, setPassengers] = useState([{
    id: 1,
    title: "Mr.",
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    nationality: "",
    passportNumber: "",
    specialRequests: ""
  }]);
  
  const [contactInfo, setContactInfo] = useState({
    email: "",
    phone: "",
    emergencyContact: "",
    emergencyPhone: ""
  });

  const [addOns, setAddOns] = useState({
    extraBaggage: false,
    seatUpgrade: false,
    mealUpgrade: false,
    priorityBoarding: false,
    insurance: false,
    lounge: false
  });

  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardName: "",
    billingAddress: "",
    city: "",
    zipCode: "",
    country: ""
  });

  const flight = {
    airline: "Sky Airlines",
    flightNumber: "SA 1234",
    from: "New York (JFK)",
    to: "Los Angeles (LAX)",
    departure: "08:30 AM",
    arrival: "11:45 AM",
    duration: "5h 15m",
    date: "2024-02-15",
    class: "Economy",
    seats: ["12A"],
    basePrice: 299
  };

  const addOnOptions = [
    { id: "extraBaggage", name: "Extra Baggage (23kg)", price: 50, icon: Luggage, description: "Additional checked baggage allowance" },
    { id: "seatUpgrade", name: "Premium Seat Upgrade", price: 75, icon: Plane, description: "Extra legroom and priority boarding" },
    { id: "mealUpgrade", name: "Premium Meal Service", price: 35, icon: Utensils, description: "Gourmet meal with wine pairing" },
    { id: "priorityBoarding", name: "Priority Boarding", price: 25, icon: User, description: "Board first and get settled early" },
    { id: "insurance", name: "Travel Insurance", price: 45, icon: Shield, description: "Comprehensive travel protection" },
    { id: "lounge", name: "Airport Lounge Access", price: 60, icon: Wifi, description: "Premium lounge access at both airports" }
  ];

  const addPassenger = () => {
    setPassengers([...passengers, {
      id: passengers.length + 1,
      title: "Mr.",
      firstName: "",
      lastName: "",
      dateOfBirth: "",
      nationality: "",
      passportNumber: "",
      specialRequests: ""
    }]);
  };

  const updatePassenger = (id: number, field: string, value: string) => {
    setPassengers(passengers.map(p => 
      p.id === id ? { ...p, [field]: value } : p
    ));
  };

  const calculateTotal = () => {
    const passengerTotal = passengers.length * flight.basePrice;
    const addOnTotal = addOnOptions.reduce((total, addon) => {
      return addOns[addon.id as keyof typeof addOns] ? total + (addon.price * passengers.length) : total;
    }, 0);
    const taxes = Math.round((passengerTotal + addOnTotal) * 0.18);
    return passengerTotal + addOnTotal + taxes;
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Passenger Information</h2>
      {passengers.map((passenger, index) => (
        <Card key={passenger.id}>
          <CardHeader>
            <CardTitle className="text-lg">Passenger {index + 1}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <Label>Title</Label>
                <Select value={passenger.title} onValueChange={(value) => updatePassenger(passenger.id, 'title', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Mr.">Mr.</SelectItem>
                    <SelectItem value="Mrs.">Mrs.</SelectItem>
                    <SelectItem value="Ms.">Ms.</SelectItem>
                    <SelectItem value="Dr.">Dr.</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>First Name</Label>
                <Input
                  value={passenger.firstName}
                  onChange={(e) => updatePassenger(passenger.id, 'firstName', e.target.value)}
                  placeholder="John"
                />
              </div>
              <div>
                <Label>Last Name</Label>
                <Input
                  value={passenger.lastName}
                  onChange={(e) => updatePassenger(passenger.id, 'lastName', e.target.value)}
                  placeholder="Doe"
                />
              </div>
              <div>
                <Label>Date of Birth</Label>
                <Input
                  type="date"
                  value={passenger.dateOfBirth}
                  onChange={(e) => updatePassenger(passenger.id, 'dateOfBirth', e.target.value)}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Nationality</Label>
                <Select value={passenger.nationality} onValueChange={(value) => updatePassenger(passenger.id, 'nationality', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select nationality" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="US">United States</SelectItem>
                    <SelectItem value="CA">Canada</SelectItem>
                    <SelectItem value="GB">United Kingdom</SelectItem>
                    <SelectItem value="DE">Germany</SelectItem>
                    <SelectItem value="FR">France</SelectItem>
                    <SelectItem value="AU">Australia</SelectItem>
                    <SelectItem value="JP">Japan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Passport Number</Label>
                <Input
                  value={passenger.passportNumber}
                  onChange={(e) => updatePassenger(passenger.id, 'passportNumber', e.target.value)}
                  placeholder="A12345678"
                />
              </div>
            </div>
            <div>
              <Label>Special Requests (Optional)</Label>
              <Textarea
                value={passenger.specialRequests}
                onChange={(e) => updatePassenger(passenger.id, 'specialRequests', e.target.value)}
                placeholder="Dietary requirements, accessibility needs, etc."
              />
            </div>
          </CardContent>
        </Card>
      ))}
      
      <Button variant="outline" onClick={addPassenger}>
        <User className="w-4 h-4 mr-2" />
        Add Another Passenger
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Email Address</Label>
              <Input
                type="email"
                value={contactInfo.email}
                onChange={(e) => setContactInfo({...contactInfo, email: e.target.value})}
                placeholder="john@example.com"
              />
            </div>
            <div>
              <Label>Phone Number</Label>
              <Input
                value={contactInfo.phone}
                onChange={(e) => setContactInfo({...contactInfo, phone: e.target.value})}
                placeholder="+1 (555) 123-4567"
              />
            </div>
            <div>
              <Label>Emergency Contact</Label>
              <Input
                value={contactInfo.emergencyContact}
                onChange={(e) => setContactInfo({...contactInfo, emergencyContact: e.target.value})}
                placeholder="Emergency contact name"
              />
            </div>
            <div>
              <Label>Emergency Phone</Label>
              <Input
                value={contactInfo.emergencyPhone}
                onChange={(e) => setContactInfo({...contactInfo, emergencyPhone: e.target.value})}
                placeholder="+1 (555) 987-6543"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Enhance Your Journey</h2>
      <p className="text-muted-foreground">Add optional services to make your travel experience even better</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addOnOptions.map((addon) => (
          <Card key={addon.id} className={`cursor-pointer transition-all ${addOns[addon.id as keyof typeof addOns] ? 'ring-2 ring-green-600 bg-green-50' : ''}`}>
            <CardContent className="p-4">
              <div className="flex items-start space-x-4">
                <Checkbox
                  checked={addOns[addon.id as keyof typeof addOns]}
                  onCheckedChange={(checked) => setAddOns({...addOns, [addon.id]: checked})}
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <addon.icon className="w-5 h-5 text-green-600" />
                    <h3 className="font-semibold">{addon.name}</h3>
                    <Badge variant="secondary">${addon.price} per person</Badge>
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
      <Card>
        <CardHeader>
          <CardTitle>Card Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Cardholder Name</Label>
            <Input
              value={paymentInfo.cardName}
              onChange={(e) => setPaymentInfo({...paymentInfo, cardName: e.target.value})}
              placeholder="John Doe"
            />
          </div>
          <div>
            <Label>Card Number</Label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                value={paymentInfo.cardNumber}
                onChange={(e) => setPaymentInfo({...paymentInfo, cardNumber: e.target.value})}
                placeholder="1234 5678 9012 3456"
                className="pl-10"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Expiry Date</Label>
              <Input
                value={paymentInfo.expiryDate}
                onChange={(e) => setPaymentInfo({...paymentInfo, expiryDate: e.target.value})}
                placeholder="MM/YY"
              />
            </div>
            <div>
              <Label>CVV</Label>
              <Input
                value={paymentInfo.cvv}
                onChange={(e) => setPaymentInfo({...paymentInfo, cvv: e.target.value})}
                placeholder="123"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Billing Address</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Address</Label>
            <Input
              value={paymentInfo.billingAddress}
              onChange={(e) => setPaymentInfo({...paymentInfo, billingAddress: e.target.value})}
              placeholder="123 Main Street"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>City</Label>
              <Input
                value={paymentInfo.city}
                onChange={(e) => setPaymentInfo({...paymentInfo, city: e.target.value})}
                placeholder="New York"
              />
            </div>
            <div>
              <Label>ZIP Code</Label>
              <Input
                value={paymentInfo.zipCode}
                onChange={(e) => setPaymentInfo({...paymentInfo, zipCode: e.target.value})}
                placeholder="10001"
              />
            </div>
          </div>
          <div>
            <Label>Country</Label>
            <Select value={paymentInfo.country} onValueChange={(value) => setPaymentInfo({...paymentInfo, country: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Select country" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="US">United States</SelectItem>
                <SelectItem value="CA">Canada</SelectItem>
                <SelectItem value="GB">United Kingdom</SelectItem>
                <SelectItem value="DE">Germany</SelectItem>
                <SelectItem value="FR">France</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center space-x-2 p-4 bg-green-50 rounded-lg">
        <Shield className="w-5 h-5 text-green-600" />
        <span className="text-sm text-green-700">Your payment is secured with 256-bit SSL encryption and PCI compliance</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button variant="outline" asChild className="mb-6">
          <Link to={`/travel/${id}`}>
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Flight Details
          </Link>
        </Button>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((stepNum) => (
              <div key={stepNum} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                  step >= stepNum ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {stepNum}
                </div>
                <div className="ml-2 text-sm hidden md:block">
                  {stepNum === 1 ? "Passengers" : stepNum === 2 ? "Add-ons" : "Payment"}
                </div>
                {stepNum < 3 && <div className={`w-16 h-1 ml-4 ${step > stepNum ? 'bg-green-600' : 'bg-gray-200'}`} />}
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
                onClick={() => step < 3 ? setStep(step + 1) : alert('Booking confirmed! Welcome to Stay Hub!')}
                className="bg-green-600 hover:bg-green-700"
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
                {/* Flight Info */}
                <div className="space-y-2">
                  <h3 className="font-semibold">{flight.airline}</h3>
                  <p className="text-sm text-muted-foreground">{flight.flightNumber}</p>
                  
                  <div className="flex items-center space-x-2 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{flight.date}</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-3 h-3" />
                      <span>{flight.from}</span>
                    </div>
                    <Plane className="w-4 h-4 text-green-600" />
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-3 h-3" />
                      <span>{flight.to}</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span>{flight.departure}</span>
                    <span>{flight.arrival}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{flight.duration}</span>
                    <Badge variant="secondary">{flight.class}</Badge>
                  </div>
                </div>

                <Separator />

                {/* Passengers */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Passengers:</span>
                    <span>{passengers.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Seats:</span>
                    <span>{flight.seats.join(", ")}</span>
                  </div>
                </div>

                <Separator />

                {/* Price Breakdown */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Flight ({passengers.length} passengers)</span>
                    <span>${flight.basePrice * passengers.length}</span>
                  </div>
                  
                  {/* Add-ons */}
                  {addOnOptions.map((addon) => 
                    addOns[addon.id as keyof typeof addOns] && (
                      <div key={addon.id} className="flex justify-between text-green-600">
                        <span>{addon.name}</span>
                        <span>+${addon.price * passengers.length}</span>
                      </div>
                    )
                  )}
                  
                  <div className="flex justify-between">
                    <span>Taxes & Fees</span>
                    <span>${Math.round((flight.basePrice * passengers.length + addOnOptions.reduce((total, addon) => {
                      return addOns[addon.id as keyof typeof addOns] ? total + (addon.price * passengers.length) : total;
                    }, 0)) * 0.18)}</span>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-green-600">${calculateTotal()}</span>
                </div>

                {/* Security Badge */}
                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                  <Shield className="w-4 h-4" />
                  <span>Secure booking with Stay Hub guarantee</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
