import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, BatteryCharging, Sun, Hammer, ChevronRight } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { ROUTE_PATHS } from '@/lib/routes';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

const IconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap,
  BatteryCharging,
  Sun,
  Hammer,
};

export const ServicesSection = () => {
  return (
    <section className="section-padding bg-muted/30" id="tjanster">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl mb-4">Våra El-tjänster</h2>
          <div className="h-1.5 w-24 bg-accent mx-auto mb-6 rounded-full" />
          <p className="text-lg text-muted-foreground">
            Vi erbjuder ett komplett utbud av elektriska tjänster för hem och företag i hela Stockholm. 
            Från akuta reparationer till framtidssäkra installationer.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = IconMap[service.icon] || Zap;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full flex flex-col group hover:shadow-xl transition-all duration-300 border-border/60">
                  <div className="relative h-48 overflow-hidden rounded-t-xl">
                    <img
                      src={service.imageUrl}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-colors" />
                    <div className="absolute top-4 left-4 bg-accent p-2 rounded-lg shadow-lg">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl group-hover:text-accent transition-colors">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-3 min-h-[4.5rem]">
                      {service.shortDescription}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <ul className="space-y-2">
                      {service.benefits.slice(0, 3).map((benefit, i) => (
                        <li key={i} className="text-sm flex items-start gap-2">
                          <div className="mt-1 h-1.5 w-1.5 rounded-full bg-accent flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="pt-0">
                    <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-all" asChild>
                      <Link to={ROUTE_PATHS.SERVICE_DETAIL(service.slug)} className="flex items-center justify-center gap-2">
                        Läs mer
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-primary rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Hittar du inte tjänsten du söker?</h3>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Vi utför i stort sett alla typer av elarbeten. Kontakta oss för en fri konsultation och prisförslag för just ditt projekt.
            </p>
            <Button size="lg" className="btn-yellow" asChild>
              <Link to={ROUTE_PATHS.CONTACT}>Kontakta oss nu</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};