import React from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ServicesSection } from "@/components/ServicesSection";
import { SERVICES } from "@/data/services";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ROUTE_PATHS } from "@/lib/routes";

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Page Hero */}
        <section className="bg-gradient-blue text-white py-20">
          <div className="container-custom text-center">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-extrabold mb-6 text-white"
            >
              Våra El-tjänster i Stockholm
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-xl max-w-2xl mx-auto text-blue-100"
            >
              Vi utför allt från akuta reparationer och eljour till installation av solceller, laddboxar och smarta hem.
            </motion.p>
          </div>
        </section>

        {/* Detailed Service List */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="space-y-24">
              {SERVICES.map((service, index) => (
                <motion.div 
                  key={service.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className={`flex flex-col lg:flex-items-center gap-12 ${
                    index % 2 !== 0 ? "lg:flex-row-reverse" : "lg:flex-row"
                  }`}
                >
                  <div className="flex-1">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                      <img 
                        src={service.imageUrl} 
                        alt={service.title} 
                        className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {service.category === 'emergency' && (
                        <div className="absolute top-4 left-4 bg-destructive text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                          Tillgänglig 24/7
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex-1 space-y-6">
                    <h2 className="text-3xl md:text-4xl font-bold">{service.title}</h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {service.fullDescription}
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {service.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                          <span className="text-sm font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {service.priceInfo && (
                      <div className="bg-muted p-4 rounded-lg border-l-4 border-accent">
                        <p className="text-sm font-semibold">Prisinformation:</p>
                        <p className="text-primary">{service.priceInfo}</p>
                      </div>
                    )}

                    <div className="pt-4 flex flex-wrap gap-4">
                      <Button asChild className="btn-yellow">
                        <Link to={ROUTE_PATHS.CONTACT}>
                          Boka installation <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                      </Button>
                      <Button variant="outline" asChild>
                        <Link to={ROUTE_PATHS.CONTACT}>
                          Få kostnadsfri offert
                        </Link>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Summary Overview Section */}
        <div className="bg-secondary/50">
          <ServicesSection />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Services;