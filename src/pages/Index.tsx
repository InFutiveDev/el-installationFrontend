import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { AboutSection } from "@/components/AboutSection";
import { ServiceAreasSection } from "@/components/ServiceAreasSection";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Zap, ShieldCheck, Clock } from "lucide-react";

const Index = () => {
  const [showCookieBanner, setShowCookieBanner] = useState(true);

  const handleAcceptAllCookies = () => {
    // Here you would set cookies and hide the banner
    setShowCookieBanner(false);
  };

  const handleCustomizeCookies = () => {
    // Open cookie settings modal or page
    alert('Anpassa dina val - Funktion ej implementerad');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Section with Contact Form integrated */}
        <HeroSection />

        {/* Trust Bar */}
        <section className="bg-primary py-8 text-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center"
              >
                <Zap className="w-10 h-10 text-accent mb-3" />
                <h3 className="text-lg font-semibold">Snabb Eljour</h3>
                <p className="text-blue-100 text-sm">Vi är på plats inom 60 minuter vid akuta fel.</p>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex flex-col items-center"
              >
                <ShieldCheck className="w-10 h-10 text-accent mb-3" />
                <h3 className="text-lg font-semibold">Auktoriserad Firma</h3>
                <p className="text-blue-100 text-sm">Trygga installationer av certifierade elektriker.</p>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col items-center"
              >
                <Clock className="w-10 h-10 text-accent mb-3" />
                <h3 className="text-lg font-semibold">Tillgängliga 24/7</h3>
                <p className="text-blue-100 text-sm">Dygnet runt service, året om i hela Stockholm.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <ServicesSection />

        {/* About the Company */}
        <AboutSection />

        {/* Geographical Coverage */}
        <ServiceAreasSection />
      </main>

      {/* Cookie Banner */}
      {showCookieBanner && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 border-t shadow-lg p-6">
          <div className="container mx-auto max-w-4xl">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold mb-2">Här kommer cookies!</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Japp, vi har cookies! Vi använder dem för att webbplatsen ska fungera så bra som möjligt för dig. De hjälper oss också att följa upp hur webbplatsen används, stödjer vår marknadsföring och ser till att webbplatsen är enkel för dig att använda. Du kan godkänna alla cookies eller ställa in vilka vi får använda.{" "}
                  <Link to="/integritetspolicy" className="text-primary underline hover:text-primary/80">
                    Cookie-policy
                  </Link>{" "}
                  <Link to="/integritetspolicy" className="text-primary underline hover:text-primary/80">
                    Integritetspolicy
                  </Link>
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    variant="outline"
                    onClick={handleCustomizeCookies}
                    className="flex-1 sm:flex-none"
                  >
                    Anpassa dina val
                  </Button>
                  <Button
                    onClick={handleAcceptAllCookies}
                    className="flex-1 sm:flex-none bg-teal-600 hover:bg-teal-700 text-white"
                  >
                    Godkänn alla cookies direkt
                  </Button>
                </div>
              </div>
              <button
                onClick={() => setShowCookieBanner(false)}
                className="flex-shrink-0 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Stäng"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Index;