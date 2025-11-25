"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { 
  CheckCircle2, 
  Mail, 
  User, 
  Lock,
  Gift,
  Plane,
  Home as HomeIcon,
  FileText
} from "lucide-react";
import type { TravelOption, SearchData } from "../page";
import { useLanguage } from "@/contexts/LanguageContext";

interface AccountCreationProps {
  option: TravelOption;
  searchData: SearchData;
  onComplete: () => void;
}

export function AccountCreation({ option, searchData, onComplete }: AccountCreationProps) {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [acceptMarketing, setAcceptMarketing] = useState(true);
  const [creating, setCreating] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !email || !password) {
      alert("Por favor, preencha todos os campos");
      return;
    }

    setCreating(true);
    
    // Simular criação de conta e envio de email
    setTimeout(() => {
      setCreating(false);
      setSuccess(true);
      
      // Após 3 segundos, voltar ao início
      setTimeout(() => {
        onComplete();
      }, 3000);
    }, 2000);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('pt-PT', { 
      day: '2-digit', 
      month: 'long', 
      year: 'numeric' 
    }).format(date);
  };

  if (success) {
    return (
      <div className="max-w-3xl mx-auto">
        <Card className="bg-gray-900/90 backdrop-blur-sm border-2 border-green-500">
          <CardContent className="pt-12 pb-12 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-900/30 mb-6">
              <CheckCircle2 className="w-12 h-12 text-green-400" />
            </div>
            
            <h2 className="text-3xl font-bold text-white mb-4">
              {t.bookingConfirmed} 🎉
            </h2>
            
            <p className="text-lg text-gray-300 mb-6">
              {t.almostDone}
            </p>

            <div className="bg-blue-900/20 p-6 rounded-xl border border-blue-800 mb-6">
              <div className="flex items-start gap-3 text-left">
                <Mail className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white mb-2">
                    Email de Confirmação Enviado
                  </p>
                  <p className="text-sm text-gray-300 mb-3">
                    {t.confirmationSent} <span className="font-semibold">{email}</span>
                  </p>
                  
                  <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                    <p className="text-xs font-semibold text-gray-300 mb-2 flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      Conteúdo do Email:
                    </p>
                    <ul className="text-xs text-gray-400 space-y-1">
                      <li>✓ Dados completos do hotel ({option.accommodation.name})</li>
                      <li>✓ Detalhes da fatura (€{option.finalPrice.toLocaleString()})</li>
                      <li>✓ Informações de check-in e check-out</li>
                      <li>✓ Contactos do alojamento</li>
                      <li>✓ Voucher de reserva</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {acceptMarketing && (
              <div className="bg-purple-900/20 p-4 rounded-lg border border-purple-800 mb-6">
                <div className="flex items-center gap-2 justify-center text-sm text-gray-300">
                  <Gift className="w-5 h-5 text-purple-400" />
                  <span>Subscreveu ofertas exclusivas e promoções especiais</span>
                </div>
              </div>
            )}

            <p className="text-sm text-gray-400">
              A redirecionar para o início em instantes...
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-900/30 mb-4">
          <CheckCircle2 className="w-10 h-10 text-green-400" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Pagamento Confirmado!
        </h2>
        <p className="text-base text-gray-400">
          {t.almostDone}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Formulário de Criação de Conta */}
        <div className="lg:col-span-2">
          <Card className="bg-gray-900/90 backdrop-blur-sm border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <User className="w-5 h-5" />
                {t.createAccount}
              </CardTitle>
              <CardDescription className="text-gray-400">
                A sua reserva será automaticamente associada à conta
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Nome Completo */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="flex items-center gap-2 text-gray-300">
                    <User className="w-4 h-4" />
                    {t.fullName}
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="João Silva"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-12 bg-gray-800 border-gray-700 text-white"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-2 text-gray-300">
                    <Mail className="w-4 h-4" />
                    {t.email}
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="joao.silva@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 bg-gray-800 border-gray-700 text-white"
                  />
                  <p className="text-xs text-gray-400">
                    Receberá apenas os dados do hotel e detalhes da fatura neste email
                  </p>
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <Label htmlFor="password" className="flex items-center gap-2 text-gray-300">
                    <Lock className="w-4 h-4" />
                    {t.password}
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Mínimo 6 caracteres"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 bg-gray-800 border-gray-700 text-white"
                  />
                </div>

                <Separator className="bg-gray-700" />

                {/* Marketing Opt-in */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-4 bg-purple-900/20 rounded-lg border border-purple-800">
                    <Checkbox
                      id="marketing"
                      checked={acceptMarketing}
                      onCheckedChange={(checked) => setAcceptMarketing(checked as boolean)}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <Label
                        htmlFor="marketing"
                        className="text-sm font-medium cursor-pointer flex items-center gap-2 text-gray-300"
                      >
                        <Gift className="w-4 h-4 text-purple-400" />
                        {t.subscribeOffers}
                      </Label>
                      <p className="text-xs text-gray-400 mt-1">
                        Fique a par das melhores ofertas de viagens, descontos especiais 
                        e campanhas de marketing personalizadas
                      </p>
                    </div>
                  </div>
                </div>

                {/* Botão de Criar Conta */}
                <Button
                  type="submit"
                  disabled={creating}
                  className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 shadow-lg"
                >
                  {creating ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      A criar conta e enviar confirmação...
                    </>
                  ) : (
                    <>
                      <User className="w-5 h-5 mr-2" />
                      {t.createAccountBtn}
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Resumo da Reserva */}
        <div className="lg:col-span-1">
          <Card className="bg-gray-900/90 backdrop-blur-sm border-gray-700 sticky top-24">
            <CardHeader>
              <CardTitle className="text-lg text-white">{t.bookingDetails}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-xs text-gray-400 mb-1">
                  ORIGEM → DESTINO
                </h4>
                <p className="font-semibold text-white flex items-center gap-2">
                  <Plane className="w-4 h-4" />
                  {searchData.origin} → {searchData.destination}
                </p>
              </div>

              <Separator className="bg-gray-700" />

              <div>
                <h4 className="font-semibold text-xs text-gray-400 mb-1">
                  DATAS
                </h4>
                <p className="text-sm text-white">
                  {formatDate(searchData.checkIn)}
                </p>
                <p className="text-sm text-white">
                  {formatDate(searchData.checkOut)}
                </p>
              </div>

              <Separator className="bg-gray-700" />

              <div>
                <h4 className="font-semibold text-xs text-gray-400 mb-2">
                  {t.accommodation}
                </h4>
                <p className="text-sm font-medium text-white flex items-center gap-2">
                  <HomeIcon className="w-4 h-4" />
                  {option.accommodation.name}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  ⭐ {option.accommodation.rating} • {option.accommodation.type}
                </p>
              </div>

              <Separator className="bg-gray-700" />

              <div className="bg-green-900/20 p-4 rounded-lg border border-green-800">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-gray-300">
                    Total Pago
                  </span>
                  <span className="text-xl font-bold text-green-400">
                    €{option.finalPrice.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="text-xs text-gray-400 space-y-1">
                <p>✓ Pagamento confirmado</p>
                <p>✓ Reserva garantida</p>
                <p>✓ Email com dados do hotel e fatura</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
