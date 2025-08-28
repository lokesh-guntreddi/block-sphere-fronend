import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/index1";
import Index2  from "./pages/Index";
import { QuantumTutor } from "./components/QuantumTutor";
import NotFound from "./pages/NotFound";
import ExplainPage from "./pages/ExplainPage";
import LandingPage from "./pages/LandingPage";
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/index" element={<Index />} />
          <Route path="/home" element={<Index2 />} />
          <Route path="/quantum-tutor" element={<ExplainPage />} />
          <Route path="/explain" element={<QuantumTutor quantumStates={[]} entanglementGraph={{}} />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
