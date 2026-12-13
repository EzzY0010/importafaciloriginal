import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { AuthProvider } from "@/hooks/useAuth";
import React, { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { isBackendConfigured } from "@/lib/backend";
import AppResilience from "@/components/AppResilience";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import { ThemeProvider } from "next-themes";

import LandingPage from "./pages/LandingPage";
const Login = React.lazy(() => import("./pages/Login"));
const Signup = React.lazy(() => import("./pages/Signup"));
const Dashboard = React.lazy(() => import("./pages/Dashboard"));
const ResetPassword = React.lazy(() => import("./pages/ResetPassword"));
const NotFound = React.lazy(() => import("./pages/NotFound"));
const AdminPanel = React.lazy(() => import("./pages/AdminPanel"));
const PreSignup = React.lazy(() => import("./pages/PreSignup"));
const Sources = React.lazy(() => import("./pages/Sources"));
const AcessoMinicurso = React.lazy(() => import("./pages/AcessoMinicurso"));
const SpotifySuccess = React.lazy(() => import("./pages/SpotifySuccess"));
const MoreTools = React.lazy(() => import("./pages/MoreTools"));

const queryClient = new QueryClient();

const Loading = () => (
  <div className="flex min-h-screen items-center justify-center bg-hero px-6 text-center text-hero-foreground">
    <div className="space-y-3">
      <div className="mx-auto h-2 w-16 rounded-full bg-gold/70" />
      <p className="text-sm font-semibold tracking-wide">Abrindo o ImportaFácil...</p>
    </div>
  </div>
);

const MockDashboard = () => (
  <div className="min-h-screen bg-background p-4 sm:p-6">
    <div className="max-w-5xl mx-auto space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <Badge className="bg-accent/20 text-accent border border-accent/30">Modo temporário (mock)</Badge>
      </div>

      <Card className="card-premium">
        <CardHeader>
          <CardTitle>Interface restaurada</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>O backend está temporariamente indisponível neste ambiente, então os dados exibidos abaixo são estáticos para manter o layout funcional.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-lg border border-border bg-card">
              <p className="text-xs">Total de peças</p>
              <p className="text-xl font-bold text-foreground">12</p>
            </div>
            <div className="p-3 rounded-lg border border-border bg-card">
              <p className="text-xs">Frete médio</p>
              <p className="text-xl font-bold text-foreground">R$ 38,00</p>
            </div>
            <div className="p-3 rounded-lg border border-border bg-card">
              <p className="text-xs">Lucro estimado</p>
              <p className="text-xl font-bold text-foreground">R$ 1.240,00</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-2">
        <Button asChild>
          <Link to="/admin">Abrir Admin</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/login">Ir para Login</Link>
        </Button>
      </div>
    </div>
  </div>
);

const MockAdminPanel = () => (
  <div className="min-h-screen bg-background p-4 sm:p-6">
    <div className="max-w-5xl mx-auto space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-foreground">Painel Admin</h1>
        <Badge className="bg-accent/20 text-accent border border-accent/30">Modo temporário (mock)</Badge>
      </div>

      <Card className="card-premium">
        <CardHeader>
          <CardTitle>Dispositivos bloqueados (mock)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="p-3 rounded-lg border border-border bg-card">
            <p className="font-medium text-foreground">Aluno Demo 1</p>
            <p className="text-muted-foreground">IP: 189.120.xx.xx · São Paulo, BR · FP: demo-fp-001</p>
          </div>
          <div className="p-3 rounded-lg border border-border bg-card">
            <p className="font-medium text-foreground">Aluno Demo 2</p>
            <p className="text-muted-foreground">IP: 177.18.xx.xx · Lisboa, PT · FP: demo-fp-002</p>
          </div>
        </CardContent>
      </Card>

      <Button variant="outline" asChild>
        <Link to="/dashboard">Voltar ao Dashboard</Link>
      </Button>
    </div>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <LanguageProvider>
        <AuthProvider>
          <TooltipProvider>
          <AppResilience />
          <WhatsAppFloatingButton />
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Suspense fallback={<Loading />}>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/cadastro" element={<PreSignup />} />
                <Route path="/fontes" element={<Sources />} />
                <Route path="/acesso-minicurso" element={<AcessoMinicurso />} />
                <Route path="/sucesso" element={<SpotifySuccess />} />
                <Route path="/ferramentas" element={<MoreTools />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/admin" element={<AdminPanel />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
          </TooltipProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
