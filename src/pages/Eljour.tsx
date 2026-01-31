import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SERVICES, COMPANY_INFO, SERVICE_AREAS } from '@/data/services';
import { IMAGES } from '@/assets/images';
import { Zap, Phone, Clock, ShieldCheck, MapPin, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const Eljour: React.FC = () => {
  const eljourService = SERVICES.find(s => s.slug === 'eljour') || SERVICES[0];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-red-900 via-red-800 to-black text-white pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img 
              src={IMAGES.EMERGENCY_SERVICE_3}
              alt="Eljour Stockholm Background" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="container-custom relative z-10">
            <div className="max-w-3xl">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 bg-red-600 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6 animate-pulse"
              >
                <Zap size={16} fill="currentColor" />
                Aktiv Eljour 24/7
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-6xl font-extrabold mb-6 text-white"
              >
                Akut Elektriker i Stockholm – På plats inom 60 min
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-red-50 mb-8 max-w-2xl"
              >
                {eljourService.shortDescription} Vi åtgärdar strömavbrott, elfel och farliga installationer dygnet runt, året om.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                <Button 
                  size="lg" 
                  className="bg-white text-red-700 hover:bg-red-50 text-lg font-bold h-16 px-8 rounded-xl shadow-2xl eljour-glow"
                  asChild
                >
                  <a href={`tel:${COMPANY_INFO.emergencyPhone.replace(/\s/g, '')}`}>
                    <Phone className="mr-2 h-6 w-6 fill-current" />
                    Ring Jour: {COMPANY_INFO.emergencyPhone}
                  </a>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why Choose Us / Speed Section */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="border-none shadow-lg bg-red-50">
                <CardContent className="pt-8">
                  <Clock className="text-red-600 mb-4 h-10 w-10" />
                  <h3 className="text-xl font-bold mb-2 text-red-900">Snabb Inställelse</h3>
                  <p className="text-red-800/80">Vi strävar efter att vara hos dig inom 60 minuter i hela Storstockholm.</p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-lg bg-blue-50">
                <CardContent className="pt-8">
                  <ShieldCheck className="text-primary mb-4 h-10 w-10" />
                  <h3 className="text-xl font-bold mb-2 text-primary">Behöriga Elektriker</h3>
                  <p className="text-primary/80">Alla våra elektriker är auktoriserade och har lång erfarenhet av akutservice.</p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-lg bg-yellow-50">
                <CardContent className="pt-8">
                  <AlertTriangle className="text-accent-foreground mb-4 h-10 w-10" />
                  <h3 className="text-xl font-bold mb-2 text-accent-foreground">Säkerheten först</h3>
                  <p className="text-accent-foreground/80">Vi lämnar aldrig en kund med en farlig elanläggning. Din trygghet är vår prioritet.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Detailed Service Info */}
        <section className="section-padding bg-slate-50">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">När ska man ringa eljouren?</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Det finns situationer där du inte bör vänta till nästa arbetsdag. Elfel kan vara direkt livsfarliga eller orsaka omfattande egendomsskador.
                </p>
                <ul className="space-y-4">
                  {eljourService.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-1 bg-red-100 p-1 rounded-full">
                        <CheckCircle2 className="h-5 w-5 text-red-600" />
                      </div>
                      <span className="text-lg font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-10 p-6 bg-white border-l-4 border-red-600 rounded-r-xl shadow-sm">
                  <h4 className="font-bold text-red-900 mb-2">Viktigt!</h4>
                  <p className="text-sm text-red-800">
                    Om du ser rök, gnistor eller känner en stark lukt av bränd plast – bryt huvudströmmen omedelbart om det är säkert, och ring oss direkt.
                  </p>
                </div>
              </div>
              <div className="relative">
                <img 
                  src={IMAGES.EMERGENCY_SERVICE_3} 
                  alt="Elektriker i arbete"
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-primary text-white p-8 rounded-xl shadow-xl hidden md:block">
                  <p className="text-3xl font-bold">24/7</p>
                  <p className="text-sm uppercase tracking-widest opacity-80">Tillgänglighet</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing & Process */}
        <section className="section-padding bg-white">
          <div className="container-custom text-center max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Tydlig prissättning för eljour</h2>
            <p className="text-lg text-muted-foreground mb-12">
              Vi tillämpar transparenta priser även vid akuta ärenden. Du får alltid veta jouravgiften direkt i telefonen.
            </p>
            <div className="bg-slate-50 p-8 rounded-3xl border border-dashed border-slate-300">
              <div className="flex flex-col md:flex-row justify-around items-center gap-8">
                <div>
                  <p className="text-sm uppercase text-muted-foreground font-bold tracking-widest mb-1">Prisinfo</p>
                  <p className="text-2xl font-bold">{eljourService.priceInfo}</p>
                </div>
                <div className="h-px w-16 md:h-16 md:w-px bg-slate-300" />
                <div>
                  <p className="text-sm uppercase text-muted-foreground font-bold tracking-widest mb-1">Betalning</p>
                  <p className="text-2xl font-bold">Kort eller Faktura</p>
                </div>
                <div className="h-px w-16 md:h-16 md:w-px bg-slate-300" />
                <div>
                  <p className="text-sm uppercase text-muted-foreground font-bold tracking-widest mb-1">ROT-Avdrag</p>
                  <p className="text-2xl font-bold">Gäller på arbetskostnad</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Service Areas Section */}
        <section className="section-padding bg-slate-900 text-white">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Vi täcker hela Stockholm</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">Oavsett var i länet du befinner dig har vi elektriker redo för utryckning.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {SERVICE_AREAS.map((area, idx) => (
                <div key={idx} className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                  <MapPin className="text-red-500 mb-4 h-6 w-6" />
                  <h3 className="text-xl font-bold mb-3">{area.name}</h3>
                  <ul className="space-y-2 text-slate-400 text-sm">
                    {area.popularLocations.map((loc, lIdx) => (
                      <li key={lIdx}>• {loc}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-12 bg-red-600">
          <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-white">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Behöver du akut hjälp just nu?</h2>
              <p className="text-red-100">Våra tekniker väntar på ditt samtal.</p>
            </div>
            <Button 
              size="lg" 
              variant="secondary" 
              className="h-16 px-10 text-xl font-bold rounded-full"
              asChild
            >
              <a href={`tel:${COMPANY_INFO.emergencyPhone.replace(/\s/g, '')}`}>
                Ring {COMPANY_INFO.emergencyPhone}
              </a>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Eljour;