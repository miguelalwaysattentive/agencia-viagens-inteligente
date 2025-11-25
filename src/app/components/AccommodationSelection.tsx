"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Home, Users, Castle, Hotel, ArrowLeft } from "lucide-react";
import type { AccommodationType, SearchData } from "../page";
import { useLanguage } from "@/contexts/LanguageContext";

interface AccommodationSelectionProps {
  searchData: SearchData;
  onSelect: (type: AccommodationType) => void;
  onBack: () => void;
}

export function AccommodationSelection({ searchData, onSelect, onBack }: AccommodationSelectionProps) {
  const { t } = useLanguage();

  const accommodationOptions = [
    {
      type: "hotel" as AccommodationType,
      icon: Hotel,
      title: t.hotels,
      description: t.hotelsDesc,
      color: "from-blue-500 to-blue-600",
    },
    {
      type: "apartment" as AccommodationType,
      icon: Building2,
      title: t.apartments,
      description: t.apartmentsDesc,
      color: "from-purple-500 to-purple-600",
    },
    {
      type: "hostel" as AccommodationType,
      icon: Users,
      title: t.hostels,
      description: t.hostelsDesc,
      color: "from-green-500 to-green-600",
    },
    {
      type: "villa" as AccommodationType,
      icon: Castle,
      title: t.villas,
      description: t.villasDesc,
      color: "from-amber-500 to-amber-600",
    },
    {
      type: "other" as AccommodationType,
      icon: Home,
      title: t.others,
      description: t.othersDesc,
      color: "from-cyan-500 to-cyan-600",
    },
  ];

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('pt-PT', { 
      day: '2-digit', 
      month: 'long', 
      year: 'numeric' 
    }).format(date);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <Button
        variant="ghost"
        onClick={onBack}
        className="mb-6 text-gray-300 hover:text-white hover:bg-gray-800"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        {t.backToSearch}
      </Button>

      <div className="text-center mb-8 sm:mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          {t.chooseAccommodation}
        </h2>
        <p className="text-base sm:text-lg text-gray-400 mb-2">
          {t.destination}: <span className="font-semibold text-blue-400">{searchData.destination}</span>
        </p>
        <p className="text-sm text-gray-500">
          {formatDate(searchData.checkIn)} - {formatDate(searchData.checkOut)}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {accommodationOptions.map((option) => {
          const Icon = option.icon;
          return (
            <Card
              key={option.type}
              className="group cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-105 border-2 hover:border-blue-500 bg-gray-900/90 backdrop-blur-sm border-gray-700"
              onClick={() => onSelect(option.type)}
            >
              <CardHeader className="text-center">
                <div className={`mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br ${option.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl text-white">{option.title}</CardTitle>
                <CardDescription className="text-base text-gray-400">
                  {option.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button
                  className={`w-full bg-gradient-to-r ${option.color} hover:opacity-90 transition-opacity`}
                >
                  {t.select}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-12 p-6 bg-blue-900/20 rounded-xl border border-blue-800">
        <h3 className="font-semibold text-lg text-white mb-2">
          {t.tipTitle}
        </h3>
        <p className="text-gray-300">
          {t.tipDescription}
        </p>
      </div>
    </div>
  );
}
