"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  ArrowLeft, 
  Star, 
  Plane, 
  Clock, 
  MapPin, 
  Sparkles,
  TrendingUp,
  DollarSign,
  Check
} from "lucide-react";
import type { AccommodationType, SearchData, TravelOption } from "../page";
import { useLanguage } from "@/contexts/LanguageContext";

interface TravelOptionsProps {
  searchData: SearchData;
  accommodationType: AccommodationType;
  onSelect: (option: TravelOption) => void;
  onBack: () => void;
}

export function TravelOptions({ searchData, accommodationType, onSelect, onBack }: TravelOptionsProps) {
  const { t } = useLanguage();
  const [options, setOptions] = useState<TravelOption[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simular pesquisa de opções
    setLoading(true);
    setTimeout(() => {
      const generatedOptions = generateTravelOptions(searchData, accommodationType, t);
      setOptions(generatedOptions);
      setLoading(false);
    }, 2000);
  }, [searchData, accommodationType, t]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="text-center py-20">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500 mb-6"></div>
          <h3 className="text-2xl font-semibold text-white mb-2">
            {t.searching}
          </h3>
          <p className="text-gray-400">
            {t.comparingOffers}
          </p>
        </div>
      </div>
    );
  }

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

      <div className="text-center mb-8 sm:mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          {t.chooseIdealOption}
        </h2>
        <p className="text-base sm:text-lg text-gray-400">
          3 {t.personalizedOptions} {searchData.destination}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {options.map((option) => (
          <OptionCard key={option.id} option={option} onSelect={onSelect} />
        ))}
      </div>

      <div className="p-6 bg-green-900/20 rounded-xl border border-green-800">
        <div className="flex items-start gap-3">
          <Check className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-lg text-white mb-2">
              {t.allPricesInclude}
            </h3>
            <p className="text-gray-300">
              {t.noCosts}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function OptionCard({ option, onSelect }: { option: TravelOption; onSelect: (option: TravelOption) => void }) {
  const { t } = useLanguage();

  const getIcon = () => {
    switch (option.type) {
      case "economic":
        return <DollarSign className="w-6 h-6" />;
      case "balanced":
        return <TrendingUp className="w-6 h-6" />;
      case "premium":
        return <Sparkles className="w-6 h-6" />;
    }
  };

  const getColor = () => {
    switch (option.type) {
      case "economic":
        return "from-green-500 to-emerald-600";
      case "balanced":
        return "from-blue-500 to-cyan-600";
      case "premium":
        return "from-purple-500 to-pink-600";
    }
  };

  return (
    <Card className={`relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-105 ${
      option.recommended ? 'border-2 border-purple-400' : 'border-2 border-gray-700'
    } bg-gray-900/90 backdrop-blur-sm`}>
      {option.recommended && (
        <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 text-sm font-semibold rounded-bl-lg">
          ⭐ {t.recommended}
        </div>
      )}

      <CardHeader>
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${getColor()} flex items-center justify-center mb-4 shadow-lg`}>
          {getIcon()}
        </div>
        <CardTitle className="text-2xl text-white">{option.title}</CardTitle>
        <CardDescription className="text-base text-gray-400">{option.description}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Alojamento */}
        <div>
          <h4 className="font-semibold text-sm text-gray-400 mb-2 flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            {t.accommodation}
          </h4>
          <p className="font-semibold text-white mb-1">
            {option.accommodation.name}
          </p>
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="ml-1 text-sm font-semibold text-white">{option.accommodation.rating}</span>
            </div>
            <Badge variant="secondary" className="text-xs bg-gray-800 text-gray-300">
              {option.accommodation.type}
            </Badge>
          </div>
          <div className="flex flex-wrap gap-1">
            {option.accommodation.amenities.slice(0, 3).map((amenity, idx) => (
              <Badge key={idx} variant="outline" className="text-xs border-gray-700 text-gray-400">
                {amenity}
              </Badge>
            ))}
          </div>
        </div>

        <Separator className="bg-gray-700" />

        {/* Voo */}
        <div>
          <h4 className="font-semibold text-sm text-gray-400 mb-2 flex items-center gap-2">
            <Plane className="w-4 h-4" />
            {t.flight}
          </h4>
          <p className="text-sm text-gray-300 mb-1">
            <span className="font-semibold">{option.flight.departure}</span> → <span className="font-semibold">{option.flight.arrival}</span>
          </p>
          <div className="flex items-center gap-3 text-sm text-gray-400">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {option.flight.duration}
            </span>
            <span>•</span>
            <span>{option.flight.airline}</span>
          </div>
        </div>

        <Separator className="bg-gray-700" />

        {/* Preço */}
        <div>
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-3xl font-bold text-white">
              €{option.finalPrice.toLocaleString()}
            </span>
            <span className="text-sm text-gray-400">{t.perPerson}</span>
          </div>
          <p className="text-xs text-gray-500">
            {t.basePrice}: €{option.basePrice.toLocaleString()} + Taxa 10%
          </p>
        </div>

        <Button
          onClick={() => onSelect(option)}
          className={`w-full h-12 text-base font-semibold bg-gradient-to-r ${getColor()} hover:opacity-90 transition-opacity shadow-lg`}
        >
          {t.selectOption}
        </Button>
      </CardContent>
    </Card>
  );
}

// Função para gerar opções de viagem simuladas
function generateTravelOptions(searchData: SearchData, accommodationType: AccommodationType, t: any): TravelOption[] {
  const basePrice = 800;
  
  // Opção Económica
  const economicBase = basePrice * 0.7;
  const economicWithTax = economicBase * 1.1;
  
  // Opção Preço/Qualidade
  const balancedBase = basePrice;
  const balancedWithTax = balancedBase * 1.1;
  
  // Opção Premium (com acréscimo de 20%)
  const premiumBase = basePrice * 1.5 * 1.2;
  const premiumWithTax = premiumBase * 1.1;

  const accommodationNames = {
    hotel: ["Hotel Central Plaza", "Grand Hotel Europa", "Luxury Palace Hotel"],
    apartment: ["Modern City Apartments", "Downtown Residence", "Premium Suites"],
    hostel: ["Traveler's Hostel", "Backpacker's Inn", "Social Hub Hostel"],
    villa: ["Villa Sunset", "Private Estate Villa", "Luxury Villa Resort"],
    other: ["Boutique Guesthouse", "Unique Stay", "Local Experience Lodge"],
  };

  return [
    {
      id: "economic",
      type: "economic",
      title: t.economicOption,
      description: t.economicDesc,
      accommodation: {
        name: accommodationNames[accommodationType][0],
        rating: 4.0,
        type: accommodationType === "hotel" ? t.hotels : t.apartments,
        amenities: ["Wi-Fi Grátis", "Pequeno-almoço", "Ar condicionado"],
      },
      flight: {
        departure: searchData.origin,
        arrival: searchData.destination,
        duration: "2h 30m",
        airline: "Budget Airlines",
      },
      basePrice: Math.round(economicBase),
      finalPrice: Math.round(economicWithTax),
    },
    {
      id: "balanced",
      type: "balanced",
      title: t.balancedOption,
      description: t.balancedDesc,
      accommodation: {
        name: accommodationNames[accommodationType][1],
        rating: 4.5,
        type: accommodationType === "hotel" ? t.hotels + " Premium" : t.apartments + " Premium",
        amenities: ["Centro da cidade", "Piscina", "Ginásio", "Wi-Fi"],
      },
      flight: {
        departure: searchData.origin,
        arrival: searchData.destination,
        duration: "2h 15m",
        airline: "National Airways",
      },
      basePrice: Math.round(balancedBase),
      finalPrice: Math.round(balancedWithTax),
    },
    {
      id: "premium",
      type: "premium",
      title: t.premiumOption,
      description: t.premiumDesc,
      accommodation: {
        name: accommodationNames[accommodationType][2],
        rating: 5.0,
        type: accommodationType === "hotel" ? t.hotels + " Deluxe" : "Suite Premium",
        amenities: ["Spa & Jacuzzi", "Vista panorâmica", "Concierge 24h", "Transfer incluído"],
      },
      flight: {
        departure: searchData.origin,
        arrival: searchData.destination,
        duration: "2h 10m",
        airline: "Premium Airlines",
      },
      basePrice: Math.round(premiumBase / 1.1),
      finalPrice: Math.round(premiumWithTax),
      recommended: true,
    },
  ];
}
