import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Award, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { COMPANY_INFO } from "@/data/services";
import { IMAGES } from "@/assets/images";

export const AboutSection = () => {
  const credentials = [
    {
      icon: <Award className="w-8 h-8 text-accent" />,
      title: "Auktoriserade Elektriker",
      description: "Vi är registrerade hos Elsäkerhetsverket och följer alla branschregler.",
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-accent" />,
      title: "Fullt Försäkrade",
      description: "Trygghet för dig som kund med omfattande ansvarsförsäkring via Länsförsäkringar.",
    },
    {
      icon: <CheckCircle2 className="w-8 h-8 text-accent" />,
      title: "Kvalitetsgaranti",
      description: "Vi lämnar alltid garanti på utfört arbete och materialval av högsta kvalitet.",
    },
    {
      icon: <Clock className="w-8 h-8 text-accent" />,
      title: "Lång Erfarenhet",
      description: "Över 15 års erfarenhet av elinstallationer i Stockholmsregionen.",
    },
  ];

  return (
    <section id="om-oss" className="section-padding bg-white overflow-hidden">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-6">
              Din lokala expert på el i Stockholm
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              {COMPANY_INFO.legalName} är ett modernt elinstallationsföretag som kombinerar traditionellt hantverk med den senaste tekniken inom smarta hem och grön energi. Vi sätter alltid säkerhet och kundnöjdhet i första rummet.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {credentials.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="shrink-0">{item.icon}</div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1 text-primary">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-secondary rounded-xl border border-border">
              <p className="text-primary font-medium italic">
                "Vårt mål är att vara det självklara valet för både privatpersoner och företag i Stockholm när det kommer till säkra och hållbara elinstallationer."
              </p>
              <p className="mt-2 font-bold">— Teamet på {COMPANY_INFO.name}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative z-10 grid grid-cols-2 gap-4">
              <img
                src={IMAGES.ELECTRICIAN_TOOLS_3}
                alt="Elektriker verktyg"
                className="rounded-2xl shadow-lg w-full h-64 object-cover mt-12"
              />
              <img
                src={IMAGES.ELECTRICAL_PANEL_4}
                alt="Elinstallation panel"
                className="rounded-2xl shadow-lg w-full h-64 object-cover"
              />
            </div>
            
            {/* Floating stats card */}
            <Card className="absolute -bottom-6 -left-6 z-20 bg-primary text-white border-none shadow-2xl">
              <CardContent className="p-8">
                <div className="text-center">
                  <p className="text-4xl font-bold text-accent">5000+</p>
                  <p className="text-sm font-medium uppercase tracking-wider">Nöjda kunder</p>
                </div>
              </CardContent>
            </Card>

            {/* Background decoration */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl -z-0" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
