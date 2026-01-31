import React from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { AboutSection } from "@/components/AboutSection";
import { ServiceAreasSection } from "@/components/ServiceAreasSection";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Zap, ShieldCheck, Clock } from "lucide-react";

const Index = () => {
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

      <Footer />
    </div>
  );
};

export default Index;