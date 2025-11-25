"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  ArrowLeft,
  Star,
  Plane,
  Clock,
  MapPin,
  Bed,
  Coffee,
  Luggage,
  Info,
  Car,
  Building2,
  Calendar,
  Users,
  Mail,
  FileText,
  Ticket,
} from "lucide-react";
import type { TravelOption, SearchData } from "../page";
import { useLanguage } from "@/contexts/LanguageContext";
import Image from "next/image";
import { Checkbox } from "@/components/ui/checkbox";

interface OptionDetailsProps {
  option: TravelOption;
  searchData: SearchData;
  onBack: () => void;
  onConfirm: () => void;
}

interface Hotel {
  id: string;
  name: string;
  stars: number;
  price: number;
  roomType: "double" | "twin";
  breakfast: boolean;
  image: string;
  distance: number;
}

interface Airline {
  id: string;
  name: string;
  price: number;
  departure: string;
  arrival: string;
  duration: string;
  luggage: number;
}

export function OptionDetails({ option, searchData, onBack, onConfirm }: OptionDetailsProps) {
  const { t } = useLanguage();
  const [showHotelDetails, setShowHotelDetails] = useState(false);
  const [showFlightDetails, setShowFlightDetails] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [selectedAirline, setSelectedAirline] = useState<Airline | null>(null);
  const [showTransfer, setShowTransfer] = useState(false);
  const [addItinerary, setAddItinerary] = useState(false);
  const [addTicketsPackage, setAddTicketsPackage] = useState(false);

  // Dados simulados de hotéis
  const hotels: Hotel[] = [
    {
      id: "h1",
      name: option.accommodation.name,
      stars: Math.floor(option.accommodation.rating),
      price: Math.round(option.basePrice * 0.6),
      roomType: "double",
      breakfast: true,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop",
      distance: 0.5,
    },
    {
      id: "h2",
      name: "Alternative Hotel Premium",
      stars: 4,
      price: Math.round(option.basePrice * 0.55),
      roomType: "twin",
      breakfast: true,
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&h=300&fit=crop",
      distance: 1.2,
    },
    {
      id: "h3",
      name: "Budget Comfort Inn",
      stars: 3,
      price: Math.round(option.basePrice * 0.45),
      roomType: "double",
      breakfast: false,
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop",
      distance: 2.5,
    },
  ];

  // Dados simulados de companhias aéreas
  const airlines: Airline[] = [
    {
      id: "a1",
      name: option.flight.airline,
      price: Math.round(option.basePrice * 0.4),
      departure: "08:30",
      arrival: "11:00",
      duration: option.flight.duration,
      luggage: 2,
    },
    {
      id: "a2",
      name: "Sky Express",
      price: Math.round(option.basePrice * 0.35),
      departure: "14:15",
      arrival: "16:45",
      duration: "2h 30m",
      luggage: 1,
    },
    {
      id: "a3",
      name: "Premium Airways",
      price: Math.round(option.basePrice * 0.5),
      departure: "10:00",
      arrival: "12:20",
      duration: "2h 20m",
      luggage: 3,
    },
  ];

  // Pontos turísticos simulados
  const touristSpots = [
    { name: "Centro Histórico", distance: 0.8 },
    { name: "Museu Nacional", distance: 1.5 },
    { name: "Catedral Principal", distance: 0.6 },
    { name: "Parque Central", distance: 2.0 },
    { name: "Zona Comercial", distance: 1.2 },
  ];

  // Imagens do destino
  const destinationImages = [
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=600&h=400&fit=crop",
  ];

  const handleHotelSelect = (hotel: Hotel) => {
    setSelectedHotel(hotel);
  };

  const handleAirlineSelect = (airline: Airline) => {
    setSelectedAirline(airline);
  };

  const totalPrice = () => {
    const hotelPrice = selectedHotel ? selectedHotel.price : hotels[0].price;
    const airlinePrice = selectedAirline ? selectedAirline.price : airlines[0].price;
    const baseTotal = hotelPrice + airlinePrice;
    
    let extras = 0;
    if (addItinerary) extras += 15;
    if (addTicketsPackage) extras += 80;
    
    return baseTotal + extras;
  };

  const serviceFee = () => {
    return Math.round(totalPrice() * 0.1);
  };

  const finalTotal = () => {
    return totalPrice() + serviceFee();
  };

  return (
    <div className="max-w-7xl mx-auto">
      <Button
        variant="ghost"
        onClick={onBack}
        className="mb-6 text-gray-300 hover:text-white hover:bg-gray-800"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        {t.back}
      </Button>

      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          {option.title} - {searchData.destination}
        </h2>
        <p className="text-lg text-gray-400">{option.description}</p>
      </div>

      {/* Imagens do Destino */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {destinationImages.map((img, idx) => (
          <div key={idx} className="relative h-64 rounded-xl overflow-hidden">
            <Image
              src={img}
              alt={`${searchData.destination} ${idx + 1}`}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* Informações Principais */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Hotel Selecionado */}
        <Card className="bg-gray-900/90 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Building2 className="w-5 h-5" />
              {t.accommodation}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative h-48 rounded-lg overflow-hidden">
              <Image
                src={hotels[0].image}
                alt={hotels[0].name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {hotels[0].name}
              </h3>
              <div className="flex items-center gap-2 mb-3">
                {[...Array(hotels[0].stars)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex items-center gap-2">
                  <Bed className="w-4 h-4" />
                  <span>{hotels[0].roomType === "double" ? t.doubleRoom : t.twinRoom}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Coffee className="w-4 h-4" />
                  <span>{hotels[0].breakfast ? t.breakfastIncluded : t.breakfastNotIncluded}</span>
                </div>
              </div>
            </div>
            <Button
              variant="outline"
              className="w-full border-gray-600 text-gray-300 hover:bg-gray-800"
              onClick={() => setShowHotelDetails(true)}
            >
              <Info className="w-4 h-4 mr-2" />
              {t.moreDetails}
            </Button>
          </CardContent>
        </Card>

        {/* Voo Selecionado */}
        <Card className="bg-gray-900/90 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Plane className="w-5 h-5" />
              {t.flight}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 p-6 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-400">{t.departure}</p>
                  <p className="text-2xl font-bold text-white">{airlines[0].departure}</p>
                  <p className="text-sm text-gray-300">{searchData.origin}</p>
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <div className="border-t-2 border-dashed border-gray-600 w-full relative">
                    <Plane className="w-5 h-5 text-blue-400 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rotate-90" />
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-400">{t.arrival}</p>
                  <p className="text-2xl font-bold text-white">{airlines[0].arrival}</p>
                  <p className="text-sm text-gray-300">{searchData.destination}</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-300">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{airlines[0].duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Luggage className="w-4 h-4" />
                  <span>{airlines[0].luggage} {t.bags}</span>
                </div>
              </div>
            </div>
            <div>
              <p className="font-semibold text-white mb-1">{airlines[0].name}</p>
              <p className="text-sm text-gray-400">
                {searchData.checkIn.toLocaleDateString()}
              </p>
            </div>
            <Button
              variant="outline"
              className="w-full border-gray-600 text-gray-300 hover:bg-gray-800"
              onClick={() => setShowFlightDetails(true)}
            >
              <Info className="w-4 h-4 mr-2" />
              {t.moreDetails}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Distâncias dos Pontos Turísticos */}
      <Card className="bg-gray-900/90 border-gray-700 mb-8">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            {t.touristAttractions}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {touristSpots.map((spot, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg"
              >
                <span className="text-gray-300">{spot.name}</span>
                <Badge variant="secondary" className="bg-blue-900/50 text-blue-300">
                  {spot.distance} km
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Extras Opcionais */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Roteiro Personalizado */}
        <Card className="bg-gradient-to-br from-orange-900/20 to-amber-900/20 border-orange-800">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <Checkbox
                id="itinerary"
                checked={addItinerary}
                onCheckedChange={(checked) => setAddItinerary(checked as boolean)}
                className="mt-1"
              />
              <div className="flex-1">
                <label htmlFor="itinerary" className="cursor-pointer">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-orange-900/50 p-2 rounded-lg">
                      <FileText className="w-5 h-5 text-orange-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {t.personalizedItinerary}
                      </h3>
                      <p className="text-sm text-orange-400 font-semibold">+€15</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-300 mb-3">
                    {t.itineraryDesc}
                  </p>
                  <div className="bg-gray-900/50 p-3 rounded-lg">
                    <ul className="text-xs text-gray-400 space-y-1">
                      <li className="flex items-center gap-2">
                        <Mail className="w-3 h-3" />
                        {t.itineraryFeature1}
                      </li>
                      <li className="flex items-center gap-2">
                        <Calendar className="w-3 h-3" />
                        {t.itineraryFeature2}
                      </li>
                      <li className="flex items-center gap-2">
                        <MapPin className="w-3 h-3" />
                        {t.itineraryFeature3}
                      </li>
                    </ul>
                  </div>
                </label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pacote de Bilhetes Turísticos */}
        <Card className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 border-purple-800">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <Checkbox
                id="tickets"
                checked={addTicketsPackage}
                onCheckedChange={(checked) => setAddTicketsPackage(checked as boolean)}
                className="mt-1"
              />
              <div className="flex-1">
                <label htmlFor="tickets" className="cursor-pointer">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-purple-900/50 p-2 rounded-lg">
                      <Ticket className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {t.ticketsPackage}
                      </h3>
                      <p className="text-sm text-purple-400 font-semibold">+€80</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-300 mb-3">
                    {t.ticketsDesc}
                  </p>
                  <div className="bg-gray-900/50 p-3 rounded-lg">
                    <ul className="text-xs text-gray-400 space-y-1">
                      <li className="flex items-center gap-2">
                        <Ticket className="w-3 h-3" />
                        {t.ticketsFeature1}
                      </li>
                      <li className="flex items-center gap-2">
                        <Mail className="w-3 h-3" />
                        {t.ticketsFeature2}
                      </li>
                      <li className="flex items-center gap-2">
                        <Clock className="w-3 h-3" />
                        {t.ticketsFeature3}
                      </li>
                    </ul>
                  </div>
                </label>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Opção de Transfer */}
      <Card className="bg-gradient-to-r from-green-900/20 to-emerald-900/20 border-green-800 mb-8">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="bg-green-900/50 p-3 rounded-lg">
              <Car className="w-6 h-6 text-green-400" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-white mb-2">
                {t.airportTransfer}
              </h3>
              <p className="text-gray-300 mb-4">
                {t.transferDesc}
              </p>
              <Button
                variant="outline"
                className="border-green-700 text-green-400 hover:bg-green-900/30"
                onClick={() => setShowTransfer(true)}
              >
                {t.consultTransfer}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Resumo e Confirmação */}
      <Card className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border-purple-700">
        <CardContent className="p-6">
          <div className="space-y-4 mb-6">
            <div className="flex items-center justify-between text-gray-300">
              <span>{t.basePrice}:</span>
              <span className="text-xl font-semibold">€{totalPrice()}</span>
            </div>
            <div className="flex items-center justify-between text-gray-300">
              <span>Taxa de serviço (10%):</span>
              <span className="text-xl font-semibold">€{serviceFee()}</span>
            </div>
            <Separator className="bg-gray-700" />
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-white">{t.total}</h3>
                <p className="text-sm text-gray-400">{t.perPerson}</p>
              </div>
              <div className="text-right">
                <p className="text-4xl font-bold text-white">€{finalTotal()}</p>
              </div>
            </div>
          </div>
          <Button
            onClick={onConfirm}
            className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700"
          >
            {t.confirmBooking}
          </Button>
        </CardContent>
      </Card>

      {/* Modal de Detalhes do Hotel */}
      <Dialog open={showHotelDetails} onOpenChange={setShowHotelDetails}>
        <DialogContent className="bg-gray-900 border-gray-700 max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white text-2xl">{t.availableHotels}</DialogTitle>
            <DialogDescription className="text-gray-400">
              {t.selectPreferredHotel}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            {hotels.map((hotel) => (
              <Card
                key={hotel.id}
                className={`bg-gray-800/50 border-2 cursor-pointer transition-all ${
                  selectedHotel?.id === hotel.id
                    ? "border-purple-500"
                    : "border-gray-700 hover:border-gray-600"
                }`}
                onClick={() => handleHotelSelect(hotel)}
              >
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div className="relative w-32 h-32 rounded-lg overflow-hidden flex-shrink-0">
                      <Image src={hotel.image} alt={hotel.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-white mb-2">{hotel.name}</h4>
                      <div className="flex items-center gap-2 mb-3">
                        {[...Array(hotel.stars)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm text-gray-300 mb-3">
                        <div className="flex items-center gap-2">
                          <Bed className="w-4 h-4" />
                          <span>{hotel.roomType === "double" ? t.doubleRoom : t.twinRoom}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Coffee className="w-4 h-4" />
                          <span>{hotel.breakfast ? t.breakfastIncluded : t.breakfastNotIncluded}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{hotel.distance} km {t.fromCenter}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-2xl font-bold text-white">
                          €{hotel.price}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal de Detalhes do Voo */}
      <Dialog open={showFlightDetails} onOpenChange={setShowFlightDetails}>
        <DialogContent className="bg-gray-900 border-gray-700 max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white text-2xl">{t.availableFlights}</DialogTitle>
            <DialogDescription className="text-gray-400">
              {t.selectPreferredFlight}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            {airlines.map((airline) => (
              <Card
                key={airline.id}
                className={`bg-gray-800/50 border-2 cursor-pointer transition-all ${
                  selectedAirline?.id === airline.id
                    ? "border-blue-500"
                    : "border-gray-700 hover:border-gray-600"
                }`}
                onClick={() => handleAirlineSelect(airline)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold text-white">{airline.name}</h4>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-white">
                        €{airline.price}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between bg-gray-900/50 p-4 rounded-lg mb-3">
                    <div>
                      <p className="text-sm text-gray-400">{t.departure}</p>
                      <p className="text-xl font-bold text-white">{airline.departure}</p>
                    </div>
                    <div className="flex-1 flex items-center justify-center">
                      <div className="border-t-2 border-dashed border-gray-600 w-full relative">
                        <Plane className="w-5 h-5 text-blue-400 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rotate-90" />
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-400">{t.arrival}</p>
                      <p className="text-xl font-bold text-white">{airline.arrival}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-300">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{airline.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Luggage className="w-4 h-4" />
                      <span>{airline.luggage} {t.bags}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{searchData.checkIn.toLocaleDateString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal de Transfer */}
      <Dialog open={showTransfer} onOpenChange={setShowTransfer}>
        <DialogContent className="bg-gray-900 border-gray-700">
          <DialogHeader>
            <DialogTitle className="text-white text-2xl">{t.airportTransfer}</DialogTitle>
            <DialogDescription className="text-gray-400">
              {t.transferOptions}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <Card className="bg-gray-800/50 border-gray-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-lg font-semibold text-white">{t.privateTaxi}</h4>
                  <p className="text-xl font-bold text-white">€35</p>
                </div>
                <p className="text-sm text-gray-400 mb-3">{t.privateTaxiDesc}</p>
                <Button className="w-full bg-green-700 hover:bg-green-800">
                  {t.bookTransfer}
                </Button>
              </CardContent>
            </Card>
            <Card className="bg-gray-800/50 border-gray-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-lg font-semibold text-white">{t.sharedShuttle}</h4>
                  <p className="text-xl font-bold text-white">€15</p>
                </div>
                <p className="text-sm text-gray-400 mb-3">{t.sharedShuttleDesc}</p>
                <Button className="w-full bg-green-700 hover:bg-green-800">
                  {t.bookTransfer}
                </Button>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
