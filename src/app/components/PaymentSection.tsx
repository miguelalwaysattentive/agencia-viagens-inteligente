"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { 
  ArrowLeft, 
  CreditCard, 
  Lock, 
  Calendar,
  User,
  Check
} from "lucide-react";
import type { TravelOption } from "../page";
import { useLanguage } from "@/contexts/LanguageContext";

interface PaymentSectionProps {
  option: TravelOption;
  onComplete: () => void;
  onBack: () => void;
}

export function PaymentSection({ option, onComplete, onBack }: PaymentSectionProps) {
  const { t } = useLanguage();
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [processing, setProcessing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!cardNumber || !cardName || !expiryDate || !cvv) {
      alert("Por favor, preencha todos os campos do cartão");
      return;
    }

    setProcessing(true);
    
    // Simular processamento de pagamento
    setTimeout(() => {
      setProcessing(false);
      onComplete();
    }, 2000);
  };

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '');
    const formatted = cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
    return formatted.slice(0, 19); // 16 dígitos + 3 espaços
  };

  const formatExpiryDate = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4);
    }
    return cleaned;
  };

  return (
    <div className="max-w-5xl mx-auto">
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
          {t.paymentDetails}
        </h2>
        <p className="text-base text-gray-400">
          {t.securePayment}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Formulário de Pagamento */}
        <div className="lg:col-span-2">
          <Card className="bg-gray-900/90 backdrop-blur-sm border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <CreditCard className="w-5 h-5" />
                {t.cardNumber}
              </CardTitle>
              <CardDescription className="text-gray-400">
                {t.securePayment}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Número do Cartão */}
                <div className="space-y-2">
                  <Label htmlFor="cardNumber" className="flex items-center gap-2 text-gray-300">
                    <CreditCard className="w-4 h-4" />
                    {t.cardNumber}
                  </Label>
                  <Input
                    id="cardNumber"
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                    maxLength={19}
                    className="text-lg tracking-wider bg-gray-800 border-gray-700 text-white"
                  />
                </div>

                {/* Nome no Cartão */}
                <div className="space-y-2">
                  <Label htmlFor="cardName" className="flex items-center gap-2 text-gray-300">
                    <User className="w-4 h-4" />
                    {t.cardholderName}
                  </Label>
                  <Input
                    id="cardName"
                    type="text"
                    placeholder="NOME COMPLETO"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value.toUpperCase())}
                    className="text-lg bg-gray-800 border-gray-700 text-white"
                  />
                </div>

                {/* Data de Validade e CVV */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiryDate" className="flex items-center gap-2 text-gray-300">
                      <Calendar className="w-4 h-4" />
                      {t.expiryDate}
                    </Label>
                    <Input
                      id="expiryDate"
                      type="text"
                      placeholder="MM/AA"
                      value={expiryDate}
                      onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
                      maxLength={5}
                      className="text-lg bg-gray-800 border-gray-700 text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cvv" className="flex items-center gap-2 text-gray-300">
                      <Lock className="w-4 h-4" />
                      {t.cvv}
                    </Label>
                    <Input
                      id="cvv"
                      type="text"
                      placeholder="123"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                      maxLength={3}
                      className="text-lg bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                </div>

                <Separator className="bg-gray-700" />

                {/* Botão de Pagamento */}
                <Button
                  type="submit"
                  disabled={processing}
                  className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-lg"
                >
                  {processing ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      A processar pagamento...
                    </>
                  ) : (
                    <>
                      <Lock className="w-5 h-5 mr-2" />
                      {t.completePayment} €{option.finalPrice.toLocaleString()}
                    </>
                  )}
                </Button>

                <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                  <Lock className="w-4 h-4" />
                  <span>Pagamento 100% seguro e encriptado</span>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Resumo da Reserva */}
        <div className="lg:col-span-1">
          <Card className="bg-gray-900/90 backdrop-blur-sm border-gray-700 sticky top-24">
            <CardHeader>
              <CardTitle className="text-white">{t.bookingSummary}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-sm text-gray-400 mb-1">
                  OPÇÃO SELECIONADA
                </h4>
                <p className="font-semibold text-white">
                  {option.title}
                </p>
              </div>

              <Separator className="bg-gray-700" />

              <div>
                <h4 className="font-semibold text-sm text-gray-400 mb-2">
                  {t.accommodation}
                </h4>
                <p className="text-sm text-white font-medium">
                  {option.accommodation.name}
                </p>
                <p className="text-xs text-gray-400">
                  {option.accommodation.type} • ⭐ {option.accommodation.rating}
                </p>
              </div>

              <Separator className="bg-gray-700" />

              <div>
                <h4 className="font-semibold text-sm text-gray-400 mb-2">
                  {t.flight}
                </h4>
                <p className="text-sm text-white">
                  {option.flight.departure} → {option.flight.arrival}
                </p>
                <p className="text-xs text-gray-400">
                  {option.flight.airline} • {option.flight.duration}
                </p>
              </div>

              <Separator className="bg-gray-700" />

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">{t.basePrice}</span>
                  <span className="font-medium text-white">€{option.basePrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Taxa de serviço (10%)</span>
                  <span className="font-medium text-white">€{(option.finalPrice - option.basePrice).toLocaleString()}</span>
                </div>
                <Separator className="bg-gray-700" />
                <div className="flex justify-between text-lg font-bold">
                  <span className="text-white">{t.total}</span>
                  <span className="text-green-400">
                    €{option.finalPrice.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="bg-blue-900/20 p-4 rounded-lg border border-blue-800">
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-gray-300">
                    <p className="font-semibold mb-1">Inclui:</p>
                    <ul className="space-y-1 text-xs">
                      <li>• Voo ida e volta</li>
                      <li>• Alojamento completo</li>
                      <li>• Taxa de serviço</li>
                      <li>• Confirmação por email</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
