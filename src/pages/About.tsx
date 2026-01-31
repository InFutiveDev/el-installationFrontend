import React from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AboutSection } from "@/components/AboutSection";
import { COMPANY_INFO } from "@/data/services";
import { IMAGES } from "@/assets/images";
import { motion } from "framer-motion";
import { Shield, Award, Users, HardHat, CheckCircle } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Page Hero */}
        <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
          <img 
            src={IMAGES.ELECTRICAL_WORK_2} 
            alt="Om El-installation Stockholm" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/80" />
          <div className="relative container-custom text-center text-white">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-bold text-white mb-4"
            >
              Om Oss
            </motion.h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Din lokala och auktoriserade elektriker i Stockholm med fokus på kvalitet och säkerhet.
            </p>
          </div>
        </section>

        {/* Standard About Section from Components */}
        <AboutSection />

        {/* Values & Certifications */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold mb-4">Varför välja oss?</h2>
                  <p className="text-muted-foreground">
                    Sedan starten har {COMPANY_INFO.name} arbetat för att höja standarden i Stockholms elbransch. Vi tror på transparens, fasta priser och att aldrig tumma på säkerheten.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex gap-4">
                    <div className="bg-accent/10 p-3 rounded-lg h-fit">
                      <Shield className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-bold">Ansvarsförsäkring</h4>
                      <p className="text-sm text-muted-foreground">Fullt försäkrade via Länsförsäkringar upp till 10 Mkr.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-accent/10 p-3 rounded-lg h-fit">
                      <Award className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-bold">Certifierade</h4>
                      <p className="text-sm text-muted-foreground">Auktoriserat elinstallationsföretag enligt Elsäkerhetsverket.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-accent/10 p-3 rounded-lg h-fit">
                      <Users className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-bold">Erfaret Team</h4>
                      <p className="text-sm text-muted-foreground">Våra elektriker har i snitt 10+ års erfarenhet i branschen.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-accent/10 p-3 rounded-lg h-fit">
                      <HardHat className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-bold">Säkerhet först</h4>
                      <p className="text-sm text-muted-foreground">Vi följer alla svenska regler och standarder (Elinstallationsreglerna).</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <img 
                  src={IMAGES.ELECTRICIAN_TOOLS_3} 
                  alt="Professional electrical equipment" 
                  className="rounded-2xl shadow-xl"
                />
                <div className="absolute -bottom-8 -left-8 bg-primary p-8 rounded-xl text-white shadow-2xl hidden md:block">
                  <p className="text-4xl font-bold mb-1">15+</p>
                  <p className="text-blue-100 text-sm">År av erfarenhet i branschen</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Credentials Bar */}
        <section className="py-12 bg-muted">
          <div className="container-custom">
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 grayscale opacity-60">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-8 h-8 text-primary" />
                <span className="font-bold uppercase tracking-widest text-primary">Elsäkerhetsverket</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-8 h-8 text-primary" />
                <span className="font-bold uppercase tracking-widest text-primary">Installatörsföretagen</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-8 h-8 text-primary" />
                <span className="font-bold uppercase tracking-widest text-primary">ISO 9001 Certifierad</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;