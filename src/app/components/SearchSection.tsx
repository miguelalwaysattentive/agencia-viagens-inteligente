"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Search, PlaneTakeoff, PlaneLanding } from "lucide-react";
import type { SearchData } from "../page";
import { useLanguage } from "@/contexts/LanguageContext";

interface SearchSectionProps {
  onSearch: (data: SearchData) => void;
}

export function SearchSection({ onSearch }: SearchSectionProps) {
  const { t } = useLanguage();
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!origin || !destination || !checkIn || !checkOut) {
      alert("Por favor, preencha todos os campos");
      return;
    }

    onSearch({
      origin,
      destination,
      checkIn: new Date(checkIn),
      checkOut: new Date(checkOut),
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8 sm:mb-12">
        <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4">
          {t.findPerfectTrip}
        </h2>
        <p className="text-base sm:text-lg text-gray-400">
          {t.searchDestinations}
        </p>
      </div>

      <Card className="shadow-2xl border-gray-700 bg-gray-900/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl text-white">{t.searchTravel}</CardTitle>
          <CardDescription className="text-gray-400">
            {t.enterDetails}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Origem e Destino */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="origin" className="text-base font-semibold flex items-center gap-2 text-gray-300">
                  <PlaneTakeoff className="w-4 h-4" />
                  {t.departure}
                </Label>
                <div className="relative">
                  <Input
                    id="origin"
                    type="text"
                    placeholder={t.exampleOrigin}
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="text-base h-12 pl-4 bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="destination" className="text-base font-semibold flex items-center gap-2 text-gray-300">
                  <PlaneLanding className="w-4 h-4" />
                  {t.destination}
                </Label>
                <div className="relative">
                  <Input
                    id="destination"
                    type="text"
                    placeholder={t.exampleDestination}
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="text-base h-12 pl-4 bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                  />
                </div>
              </div>
            </div>

            {/* Datas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="checkIn" className="text-base font-semibold flex items-center gap-2 text-gray-300">
                  <Calendar className="w-4 h-4" />
                  {t.checkIn}
                </Label>
                <Input
                  id="checkIn"
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="text-base h-12 bg-gray-800 border-gray-700 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="checkOut" className="text-base font-semibold flex items-center gap-2 text-gray-300">
                  <Calendar className="w-4 h-4" />
                  {t.checkOut}
                </Label>
                <Input
                  id="checkOut"
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  min={checkIn || new Date().toISOString().split('T')[0]}
                  className="text-base h-12 bg-gray-800 border-gray-700 text-white"
                />
              </div>
            </div>

            {/* Botão de Pesquisa */}
            <Button
              type="submit"
              size="lg"
              className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Search className="w-5 h-5 mr-2" />
              {t.searchTravels}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Features */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
        <div className="text-center p-6 bg-gray-800/60 rounded-xl backdrop-blur-sm border border-gray-700">
          <div className="text-3xl mb-2">✈️</div>
          <h3 className="font-semibold text-white mb-1">{t.flightsIncluded}</h3>
          <p className="text-sm text-gray-400">{t.flightsDesc}</p>
        </div>
        <div className="text-center p-6 bg-gray-800/60 rounded-xl backdrop-blur-sm border border-gray-700">
          <div className="text-3xl mb-2">🏨</div>
          <h3 className="font-semibold text-white mb-1">{t.qualityAccommodation}</h3>
          <p className="text-sm text-gray-400">{t.qualityDesc}</p>
        </div>
        <div className="text-center p-6 bg-gray-800/60 rounded-xl backdrop-blur-sm border border-gray-700">
          <div className="text-3xl mb-2">💰</div>
          <h3 className="font-semibold text-white mb-1">{t.bestPrice}</h3>
          <p className="text-sm text-gray-400">{t.bestPriceDesc}</p>
        </div>
      </div>
    </div>
  );
}
