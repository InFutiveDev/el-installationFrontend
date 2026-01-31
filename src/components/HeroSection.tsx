import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactForm } from '@/components/ContactForm';
import { ROUTE_PATHS } from '@/lib/routes';
import { COMPANY_INFO } from '@/data/services';
import { IMAGES } from '@/assets/images';

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={IMAGES.SWEDISH_HOUSE_1}
          alt="Professionell elinstallation Stockholm"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40" />
      </div>

      <div className="container-custom relative z-10 grid lg:grid-cols-2 gap-12 items-center py-16 md:py-24">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-white"
        >
          <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/30 text-accent px-4 py-2 rounded-full mb-6">
            <Zap className="w-4 h-4" />
            <span className="text-sm font-bold tracking-wide uppercase">Behöriga Elektriker i Stockholm</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Säker Elinstallation & <br />
            <span className="text-accent">Akut Eljour 24/7</span>
          </h1>
          
          <p className="text-lg md:text-xl text-blue-50/90 mb-8 max-w-xl leading-relaxed">
            Vi hjälper privatpersoner och företag med allt från laddboxar och solceller till akuta strömavbrott. Alltid med säkerhet och kvalitet i fokus.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <Button size="lg" className="btn-yellow text-lg" asChild>
              <Link to={ROUTE_PATHS.CONTACT}>Boka elektriker</Link>
            </Button>
            <a 
              href={`tel:${COMPANY_INFO.emergencyPhone.replace(/\s/g, '')}`}
              className="bg-destructive hover:bg-red-700 text-white px-8 py-3 rounded-md font-bold text-lg flex items-center gap-3 transition-all eljour-glow"
            >
              <Phone className="w-5 h-5" />
              Eljour {COMPANY_INFO.emergencyPhone}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="flex items-center gap-3">
              <div className="bg-white/10 p-2 rounded-full">
                <ShieldCheck className="w-6 h-6 text-accent" />
              </div>
              <span className="font-medium">Auktoriserat företag</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-white/10 p-2 rounded-full">
                <ShieldCheck className="w-6 h-6 text-accent" />
              </div>
              <span className="font-medium">Fullt försäkrade</span>
            </div>
          </div>
        </motion.div>

        {/* Right Content - Form */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:ml-auto w-full max-w-md"
        >
          <div className="glass-card p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-primary mb-2">Få en gratis offert</h3>
            <p className="text-muted-foreground mb-6">Beskriv ditt ärende så återkopplar vi inom 24 timmar.</p>
            <ContactForm />
          </div>
        </motion.div>
      </div>
    </section>
  );
};