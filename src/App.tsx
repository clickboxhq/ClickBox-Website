import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import ScrollToTop from "./components/ScrollToTop";
import CookieConsent from "./components/CookieConsent";
import Index from "./pages/Index";

const Contact = lazy(() => import("./pages/Contact"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Internship = lazy(() => import("./pages/Internship"));
const Jobs = lazy(() => import("./pages/Jobs"));
const ThreatLens = lazy(() => import("./pages/solutions/ThreatLens"));
const Assessment = lazy(() => import("./pages/Assessment"));
const Academy = lazy(() => import("./pages/Academy"));
const About = lazy(() => import("./pages/About"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      gcTime: 5 * 60_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const PageFallback = () => (
  <div className="flex min-h-screen items-center justify-center bg-background" aria-hidden="true">
    <div className="h-1 w-24 overflow-hidden rounded-full bg-white/8">
      <div
        className="h-full w-1/2 rounded-full bg-primary/60"
        style={{ animation: "navLoader 1.2s ease-in-out infinite" }}
      />
    </div>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/academy" element={<Academy />} />
            <Route path="/about" element={<About />} />
            <Route path="/internship" element={<Internship />} />
            <Route path="/careers/jobs" element={<Jobs />} />
            <Route path="/solutions/threatlens" element={<ThreatLens />} />
            {/* Legacy path — kept so existing inbound links keep working */}
            <Route path="/product" element={<Navigate to="/solutions/threatlens" replace />} />
            <Route path="/solutions" element={<Navigate to="/solutions/threatlens" replace />} />
            {/* Resources section retired — send old links home */}
            <Route path="/resources/*" element={<Navigate to="/" replace />} />
            <Route path="/assessment" element={<Assessment />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <CookieConsent />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
