"use client";

import { useState } from "react";
import { SearchSection } from "./components/SearchSection";
import { AccommodationSelection } from "./components/AccommodationSelection";
import { TravelOptions } from "./components/TravelOptions";
import { OptionDetails } from "./components/OptionDetails";
import { PaymentSection } from "./components/PaymentSection";
import { AccountCreation } from "./components/AccountCreation";
import { LoginModal } from "./components/LoginModal";
import { Testimonials } from "./components/Testimonials";
import { Plane, LogIn, User, LogOut, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/lib/translations";

export type AccommodationType = "hotel" | "apartment" | "hostel" | "villa" | "other";

export interface SearchData {
  origin: string;
  destination: string;
  checkIn: Date;
  checkOut: Date;
}

export interface TravelOption {
  id: string;
  type: "economic" | "balanced" | "premium";
  title: string;
  description: string;
  accommodation: {
    name: string;
    rating: number;
    type: string;
    amenities: string[];
  };
  flight: {
    departure: string;
    arrival: string;
    duration: string;
    airline: string;
  };
  basePrice: number;
  finalPrice: number;
  recommended?: boolean;
}

export default function Home() {
  const { language, setLanguage, t } = useLanguage();
  const [step, setStep] = useState<"search" | "accommodation" | "options" | "details" | "payment" | "account">("search");
  const [searchData, setSearchData] = useState<SearchData | null>(null);
  const [accommodationType, setAccommodationType] = useState<AccommodationType | null>(null);
  const [selectedOption, setSelectedOption] = useState<TravelOption | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState<string | null>(null);

  const handleSearch = (data: SearchData) => {
    setSearchData(data);
    setStep("accommodation");
  };

  const handleAccommodationSelect = (type: AccommodationType) => {
    setAccommodationType(type);
    setStep("options");
  };

  const handleOptionSelect = (option: TravelOption) => {
    setSelectedOption(option);
    setStep("details");
  };

  const handleDetailsConfirm = () => {
    setStep("payment");
  };

  const handlePaymentComplete = () => {
    setStep("account");
  };

  const handleAccountCreated = () => {
    setStep("search");
    setSearchData(null);
    setAccommodationType(null);
    setSelectedOption(null);
  };

  const handleLogin = (email: string) => {
    setUser(email);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const languages: { code: Language; name: string; flag: string }[] = [
    { code: 'pt', name: 'Português', flag: '🇵🇹' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      {/* Header */}
      <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 sm:py-5">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-2.5 sm:p-3 rounded-2xl shadow-lg shadow-blue-500/20">
                <Plane className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {t.appName}
                </h1>
                <p className="text-xs sm:text-sm text-gray-400 hidden sm:block">
                  {t.appTagline}
                </p>
              </div>
            </div>

            {/* Language Selector & Login */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Language Selector */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white hover:bg-gray-800">
                    <Globe className="w-4 h-4 mr-2" />
                    <span className="hidden sm:inline">
                      {languages.find(l => l.code === language)?.flag}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-gray-900 border-gray-700">
                  {languages.map((lang) => (
                    <DropdownMenuItem
                      key={lang.code}
                      onClick={() => setLanguage(lang.code)}
                      className="text-gray-300 hover:text-white hover:bg-gray-800 cursor-pointer"
                    >
                      <span className="mr-2">{lang.flag}</span>
                      {lang.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* User Menu */}
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white hover:bg-gray-800">
                      <User className="w-4 h-4 mr-2" />
                      <span className="hidden sm:inline">{t.myAccount}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="bg-gray-900 border-gray-700">
                    <DropdownMenuItem className="text-gray-400 text-xs">
                      {user}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="text-gray-300 hover:text-white hover:bg-gray-800 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      {t.logout}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  onClick={() => setShowLogin(true)}
                  size="sm"
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">{t.login}</span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 sm:py-12">
        {step === "search" && (
          <>
            <SearchSection onSearch={handleSearch} />
            <Testimonials />
          </>
        )}
        
        {step === "accommodation" && searchData && (
          <AccommodationSelection 
            searchData={searchData}
            onSelect={handleAccommodationSelect}
            onBack={() => setStep("search")}
          />
        )}
        
        {step === "options" && searchData && accommodationType && (
          <TravelOptions
            searchData={searchData}
            accommodationType={accommodationType}
            onSelect={handleOptionSelect}
            onBack={() => setStep("accommodation")}
          />
        )}
        
        {step === "details" && selectedOption && searchData && (
          <OptionDetails
            option={selectedOption}
            searchData={searchData}
            onBack={() => setStep("options")}
            onConfirm={handleDetailsConfirm}
          />
        )}
        
        {step === "payment" && selectedOption && (
          <PaymentSection
            option={selectedOption}
            onComplete={handlePaymentComplete}
            onBack={() => setStep("details")}
          />
        )}
        
        {step === "account" && selectedOption && searchData && (
          <AccountCreation
            option={selectedOption}
            searchData={searchData}
            onComplete={handleAccountCreated}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900/80 backdrop-blur-sm border-t border-gray-800 mt-12">
        <div className="container mx-auto px-4 py-6 sm:py-8 text-center text-sm text-gray-400">
          <p>© 2024 {t.appName}. {t.allRights}.</p>
          <p className="mt-2">{t.platformDesc}</p>
        </div>
      </footer>

      {/* Login Modal */}
      {showLogin && (
        <LoginModal onClose={() => setShowLogin(false)} onLogin={handleLogin} />
      )}
    </div>
  );
}
