"use client";

import { useState, useEffect } from "react";
import { Plane, Globe, LogIn, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);
  const [user, setUser] = useState<string | null>(null);

  // Garantir que está montado no cliente
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Sistema de lembrete quando página fica em segundo plano por 5 minutos
  useEffect(() => {
    if (!isMounted) return;

    let hiddenTime: number | null = null;
    let reminderTimeout: NodeJS.Timeout | null = null;

    const handleVisibilityChange = () => {
      if (typeof document === 'undefined') return;

      if (document.hidden) {
        // Página foi para segundo plano
        hiddenTime = Date.now();
        
        // Configura lembrete para 5 minutos (300000ms)
        reminderTimeout = setTimeout(() => {
          // Verifica se ainda está em segundo plano
          if (document.hidden) {
            // Envia notificação se permitido
            if (typeof window !== 'undefined' && "Notification" in window && Notification.permission === "granted") {
              new Notification("SkyGo - Volte para continuar!", {
                body: "Sua viagem dos sonhos está esperando por você! 🌍✈️",
                icon: "/icon.svg",
                tag: "skygo-reminder"
              });
            }
          }
        }, 300000); // 5 minutos
      } else {
        // Página voltou para primeiro plano
        if (reminderTimeout) {
          clearTimeout(reminderTimeout);
          reminderTimeout = null;
        }
        hiddenTime = null;
      }
    };

    // Solicita permissão para notificações
    if (typeof window !== 'undefined' && "Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }

    if (typeof document !== 'undefined') {
      document.addEventListener("visibilitychange", handleVisibilityChange);
    }

    return () => {
      if (typeof document !== 'undefined') {
        document.removeEventListener("visibilitychange", handleVisibilityChange);
      }
      if (reminderTimeout) {
        clearTimeout(reminderTimeout);
      }
    };
  }, [isMounted]);

  const handleLogout = () => {
    setUser(null);
  };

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
                  SkyGo
                </h1>
                <p className="text-xs sm:text-sm text-gray-400 hidden sm:block">
                  Sua viagem dos sonhos começa aqui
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
                    <span className="hidden sm:inline">🇵🇹</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-gray-900 border-gray-700">
                  <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-800 cursor-pointer">
                    <span className="mr-2">🇵🇹</span>
                    Português
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-800 cursor-pointer">
                    <span className="mr-2">🇬🇧</span>
                    English
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-800 cursor-pointer">
                    <span className="mr-2">🇪🇸</span>
                    Español
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-800 cursor-pointer">
                    <span className="mr-2">🇫🇷</span>
                    Français
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* User Menu */}
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white hover:bg-gray-800">
                      <User className="w-4 h-4 mr-2" />
                      <span className="hidden sm:inline">Minha Conta</span>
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
                      Sair
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Entrar</span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 sm:py-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Encontre sua próxima aventura
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Compare voos e hotéis em um só lugar. Economize tempo e dinheiro.
          </p>
          
          <div className="bg-gray-900/90 border border-gray-700 rounded-2xl p-8 shadow-2xl">
            <p className="text-gray-300 text-lg">
              Sistema de busca em desenvolvimento...
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900/80 backdrop-blur-sm border-t border-gray-800 mt-12">
        <div className="container mx-auto px-4 py-6 sm:py-8 text-center text-sm text-gray-400">
          <p>© 2024 SkyGo. Todos os direitos reservados.</p>
          <p className="mt-2">Plataforma inteligente de comparação de viagens</p>
        </div>
      </footer>
    </div>
  );
}
