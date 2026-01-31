import React from "react";
import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import { SERVICE_AREAS } from "@/data/services";
import { Badge } from "@/components/ui/badge";

export const ServiceAreasSection = () => {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="outline" className="mb-4 border-primary text-primary px-4 py-1">
              Verksamma i hela Storstockholm
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-6">
              Var utför vi våra uppdrag?
            </h2>
            <p className="text-lg text-muted-foreground">
              Vi har elektriker stationerade runt om i hela länet för att kunna garantera snabba inställelsetider, oavsett om det gäller planerad installation eller akut eljour.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICE_AREAS.map((area, index) => (
            <motion.div
              key={area.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-border hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-bold">{area.name}</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                {area.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {area.popularLocations.map((loc) => (
                  <Badge 
                    key={loc} 
                    variant="secondary" 
                    className="bg-muted hover:bg-accent hover:text-accent-foreground transition-colors cursor-default"
                  >
                    {loc}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 p-8 bg-primary text-white rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex w-16 h-16 bg-white/10 rounded-2xl items-center justify-center shrink-0">
              <Navigation className="w-8 h-8 text-accent" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">Behöver du en elektriker nu?</h3>
              <p className="text-blue-100">Vi täcker även Lidingö, Danderyd, Järfälla och Solna dygnet runt.</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <a 
              href="tel:081234567" 
              className="btn-yellow text-center whitespace-nowrap"
            >
              Ring oss: 08-123 45 67
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
