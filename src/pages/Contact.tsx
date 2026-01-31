import React from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { COMPANY_INFO, SERVICE_AREAS } from "@/data/services";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Zap, ExternalLink } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Header Section */}
        <section className="bg-primary py-20">
          <div className="container-custom text-center">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold text-white mb-6"
            >
              Kontakta Oss
            </motion.h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Oavsett om det gäller en akut eljour eller offert för ett större projekt finns vi här för att hjälpa dig.
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              
              {/* Contact Information Cards */}
              <div className="lg:col-span-1 space-y-8">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-border">
                  <h2 className="text-2xl font-bold mb-6">Kontaktuppgifter</h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/5 p-3 rounded-lg">
                        <Phone className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-muted-foreground uppercase">Växel</p>
                        <a href={`tel:${COMPANY_INFO.phone}`} className="text-lg font-bold hover:text-accent transition-colors">
                          {COMPANY_INFO.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="bg-destructive/5 p-3 rounded-lg">
                        <Zap className="w-6 h-6 text-destructive animate-pulse" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-destructive uppercase">Eljour (Dygnet runt)</p>
                        <a href={`tel:${COMPANY_INFO.emergencyPhone}`} className="text-lg font-bold text-destructive hover:underline">
                          {COMPANY_INFO.emergencyPhone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="bg-primary/5 p-3 rounded-lg">
                        <Mail className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-muted-foreground uppercase">E-post</p>
                        <a href={`mailto:${COMPANY_INFO.email}`} className="text-lg font-bold hover:text-accent transition-colors">
                          {COMPANY_INFO.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="bg-primary/5 p-3 rounded-lg">
                        <MapPin className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-muted-foreground uppercase">Kontor</p>
                        <p className="text-lg font-bold">
                          {COMPANY_INFO.address.street}<br />
                          {COMPANY_INFO.address.zipCode} {COMPANY_INFO.address.city}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-2xl shadow-sm border border-border">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    Öppettider
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between border-b border-border pb-2">
                      <span className="text-muted-foreground">Vardagar:</span>
                      <span className="font-semibold">{COMPANY_INFO.openingHours.weekdays}</span>
                    </div>
                    <div className="flex justify-between border-b border-border pb-2">
                      <span className="text-muted-foreground">Helger:</span>
                      <span className="font-semibold">{COMPANY_INFO.openingHours.weekends}</span>
                    </div>
                    <div className="flex justify-between text-destructive font-bold pt-1">
                      <span>Akut Jour:</span>
                      <span>{COMPANY_INFO.openingHours.emergency}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form Section */}
              <div className="lg:col-span-2">
                <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-border">
                  <div className="mb-8">
                    <h2 className="text-3xl font-bold mb-2">Skicka en förfrågan</h2>
                    <p className="text-muted-foreground">Fyll i formuläret nedan så återkommer vi med en offert eller svar på dina frågor inom 24 timmar.</p>
                  </div>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Placeholder & Service Areas */}
        <section className="bg-secondary/30 py-16">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Här finns vi</h2>
                <p className="text-muted-foreground mb-8">
                  Vår bas finns i Stockholm City men våra servicebilar rullar dagligen i hela Storstockholm. Vi garanterar snabb inställelsetid oavsett var du befinner dig.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {SERVICE_AREAS.map((area, i) => (
                    <div key={i} className="bg-white p-4 rounded-lg border border-border flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-accent" />
                      <span className="font-medium">{area.name}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <a 
                    href="https://maps.google.com" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-2 text-primary font-bold hover:underline"
                  >
                    Visa på Google Maps <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
              <div className="h-[400px] bg-muted rounded-2xl overflow-hidden relative shadow-inner flex items-center justify-center border border-border">
                <div className="text-center p-8">
                  <MapPin className="w-12 h-12 text-primary/30 mx-auto mb-4" />
                  <p className="text-muted-foreground font-medium">Interaktiv karta laddas...</p>
                  <p className="text-xs text-muted-foreground mt-2 italic">({COMPANY_INFO.address.street}, {COMPANY_INFO.address.city})</p>
                </div>
                {/* Note: In production, replace this with a real Google Maps or Leaflet component */}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;