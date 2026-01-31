import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ContactForm } from '@/components/ContactForm';
import { SERVICES, COMPANY_INFO } from '@/data/services';
import { ROUTE_PATHS } from '@/lib/routes';
import { motion } from 'framer-motion';
import { CheckCircle2, Phone, ArrowLeft, Clock, Shield, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const ServiceDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find(s => s.slug === slug);

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow pt-32 pb-20">
          <div className="container-custom text-center">
            <h1 className="text-4xl font-bold mb-4">Tjänst hittades inte</h1>
            <p className="text-muted-foreground mb-8">Den tjänst du söker efter finns inte.</p>
            <Button asChild>
              <Link to={ROUTE_PATHS.SERVICES}>Tillbaka till tjänster</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const isEmergencyService = service.category === 'emergency';

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className={`relative pt-32 pb-20 ${isEmergencyService ? 'bg-gradient-to-br from-red-900 via-red-800 to-black' : 'bg-gradient-blue'} text-white overflow-hidden`}>
          <div className="absolute inset-0 opacity-20">
            <img 
              src={service.imageUrl} 
              alt={service.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="container-custom relative z-10">
            <div className="max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6"
              >
                <Link 
                  to={ROUTE_PATHS.SERVICES}
                  className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-4"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Tillbaka till tjänster
                </Link>
                <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider ${
                  isEmergencyService ? 'bg-red-600 animate-pulse' : 'bg-white/20 border border-white/30'
                }`}>
                  {isEmergencyService ? '24/7 AKUT SERVICE' : 'PROFESSIONELL TJÄNST'}
                </div>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-6xl font-extrabold mb-6 text-white"
              >
                {service.title}
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-blue-50 mb-8 max-w-3xl"
              >
                {service.fullDescription}
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                {isEmergencyService ? (
                  <Button 
                    size="lg" 
                    className="bg-white text-red-700 hover:bg-red-50 text-lg font-bold h-16 px-8 rounded-xl shadow-2xl eljour-glow"
                    asChild
                  >
                    <a href={`tel:${COMPANY_INFO.emergencyPhone.replace(/\s/g, '')}`}>
                      <Phone className="mr-2 h-6 w-6" />
                      Ring Akut: {COMPANY_INFO.emergencyPhone}
                    </a>
                  </Button>
                ) : (
                  <Button size="lg" className="btn-yellow text-lg h-16 px-8" asChild>
                    <Link to={ROUTE_PATHS.CONTACT}>Boka konsultation</Link>
                  </Button>
                )}
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20 text-lg h-16 px-8"
                  asChild
                >
                  <Link to={ROUTE_PATHS.CONTACT}>Få offert</Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Service Details */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-12">
                
                {/* Features */}
                <div>
                  <h2 className="text-3xl font-bold mb-8">Vad ingår i tjänsten?</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-4 bg-muted/30 rounded-lg">
                        <CheckCircle2 className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                        <span className="font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Benefits */}
                <div>
                  <h2 className="text-3xl font-bold mb-8">Fördelar med vår tjänst</h2>
                  <div className="space-y-4">
                    {service.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-4 p-6 bg-white border border-border rounded-xl shadow-sm">
                        <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                          <div className="w-3 h-3 bg-accent rounded-full" />
                        </div>
                        <div>
                          <p className="font-semibold text-lg">{benefit}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pricing Info */}
                {service.priceInfo && (
                  <div className="bg-secondary/50 p-8 rounded-2xl border border-border">
                    <h3 className="text-2xl font-bold mb-4">Prisinformation</h3>
                    <p className="text-lg font-semibold text-primary mb-4">{service.priceInfo}</p>
                    <p className="text-muted-foreground">
                      Kontakta oss för en detaljerad offert anpassad efter dina specifika behov. 
                      Vi lämnar alltid fast pris innan arbetet påbörjas.
                    </p>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="space-y-8">
                
                {/* Contact Form */}
                <Card>
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold mb-4">Få en offert</h3>
                    <p className="text-muted-foreground mb-6">
                      Berätta om ditt projekt så återkommer vi med en skräddarsydd offert.
                    </p>
                    <ContactForm />
                  </CardContent>
                </Card>

                {/* Trust Indicators */}
                <Card>
                  <CardContent className="p-8">
                    <h3 className="text-xl font-bold mb-6">Varför välja oss?</h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Shield className="w-6 h-6 text-accent" />
                        <span className="font-medium">Auktoriserat företag</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Award className="w-6 h-6 text-accent" />
                        <span className="font-medium">Fullt försäkrade</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className="w-6 h-6 text-accent" />
                        <span className="font-medium">Snabba inställelsetider</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Emergency Contact */}
                {isEmergencyService && (
                  <Card className="bg-red-50 border-red-200">
                    <CardContent className="p-8 text-center">
                      <h3 className="text-xl font-bold text-red-900 mb-4">Akut hjälp?</h3>
                      <p className="text-red-800 mb-6">Ring oss direkt för omedelbar hjälp</p>
                      <Button 
                        className="w-full bg-red-600 hover:bg-red-700 text-white"
                        asChild
                      >
                        <a href={`tel:${COMPANY_INFO.emergencyPhone.replace(/\s/g, '')}`}>
                          <Phone className="mr-2 h-4 w-4" />
                          {COMPANY_INFO.emergencyPhone}
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Related Services */}
        <section className="section-padding bg-muted/30">
          <div className="container-custom">
            <h2 className="text-3xl font-bold text-center mb-12">Andra tjänster som kan intressera dig</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {SERVICES.filter(s => s.id !== service.id).slice(0, 3).map((relatedService) => (
                <Card key={relatedService.id} className="group hover:shadow-lg transition-all duration-300">
                  <div className="relative h-48 overflow-hidden rounded-t-xl">
                    <img
                      src={relatedService.imageUrl}
                      alt={relatedService.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2">{relatedService.title}</h3>
                    <p className="text-muted-foreground mb-4 line-clamp-2">{relatedService.shortDescription}</p>
                    <Button variant="outline" className="w-full" asChild>
                      <Link to={ROUTE_PATHS.SERVICE_DETAIL(relatedService.slug)}>
                        Läs mer
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ServiceDetail;