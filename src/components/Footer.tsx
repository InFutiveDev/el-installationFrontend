import React from "react";
import { Link } from "react-router-dom";
import { SiFacebook, SiInstagram, SiLinkedin } from "react-icons/si";
import { Phone, Mail, MapPin, Zap, Clock, Shield } from "lucide-react";
import { ROUTE_PATHS } from "@/lib/routes";
import { SERVICES, COMPANY_INFO } from "@/data/services";
import { Separator } from "@/components/ui/separator";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white pt-20 pb-10">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Brand & Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="bg-gradient-to-br from-accent to-yellow-500 p-2 rounded-xl shadow-lg">
                  <div className="relative">
                    <div className="w-8 h-8 bg-white rounded-md flex items-center justify-center">
                      <div className="w-4 h-4 bg-primary rounded-sm transform rotate-45"></div>
                    </div>
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full flex items-center justify-center">
                      <Zap className="w-2 h-2 text-primary" fill="currentColor" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tight text-white">ElektroTech</span>
                <span className="text-xs tracking-widest font-semibold uppercase text-blue-200">Stockholm AB</span>
              </div>
            </div>
            <p className="text-blue-100 text-sm leading-relaxed">
              Professionella elinstallationer och 24/7 eljour i hela Stockholm. Vi hjälper privatpersoner, BRF:er och företag med säkra och hållbara lösningar.
            </p>
            <div className="flex gap-4">
              {COMPANY_INFO.socials.facebook && (
                <a href={COMPANY_INFO.socials.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                  <SiFacebook size={24} />
                </a>
              )}
              {COMPANY_INFO.socials.instagram && (
                <a href={COMPANY_INFO.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                  <SiInstagram size={24} />
                </a>
              )}
              {COMPANY_INFO.socials.linkedin && (
                <a href={COMPANY_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                  <SiLinkedin size={24} />
                </a>
              )}
            </div>
          </div>

          {/* Services Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-white/10 pb-2">Våra Tjänster</h3>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link 
                    to={ROUTE_PATHS.SERVICE_DETAIL(service.slug)} 
                    className="text-blue-100 hover:text-accent transition-colors text-sm flex items-center gap-2"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-accent/50" />
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to={ROUTE_PATHS.ELJOUR} className="text-destructive font-bold hover:brightness-125 transition-all text-sm flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  Eljour 24/7
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-white/10 pb-2">Kontakt</h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <div>
                  <p className="font-semibold">Växel:</p>
                  <a href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`} className="text-blue-100 hover:text-accent">{COMPANY_INFO.phone}</a>
                </div>
              </li>
              <li className="flex gap-3 text-sm">
                <Zap className="w-5 h-5 text-destructive shrink-0" />
                <div>
                  <p className="font-semibold">Akut Eljour:</p>
                  <a href={`tel:${COMPANY_INFO.emergencyPhone.replace(/\s/g, '')}`} className="text-destructive font-bold">{COMPANY_INFO.emergencyPhone}</a>
                </div>
              </li>
              <li className="flex gap-3 text-sm">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <div>
                  <p className="font-semibold">E-post:</p>
                  <a href={`mailto:${COMPANY_INFO.email}`} className="text-blue-100 hover:text-accent">{COMPANY_INFO.email}</a>
                </div>
              </li>
              <li className="flex gap-3 text-sm">
                <MapPin className="w-5 h-5 text-accent shrink-0" />
                <div>
                  <p className="font-semibold">Besöksadress:</p>
                  <span className="text-blue-100">
                    {COMPANY_INFO.address.street}<br />
                    {COMPANY_INFO.address.zipCode} {COMPANY_INFO.address.city}
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Opening Hours / Trust */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-white/10 pb-2">Öppettider</h3>
            <ul className="space-y-3 mb-8">
              <li className="flex justify-between text-sm text-blue-100">
                <span>Vardagar:</span>
                <span>{COMPANY_INFO.openingHours.weekdays}</span>
              </li>
              <li className="flex justify-between text-sm text-blue-100">
                <span>Helger:</span>
                <span>{COMPANY_INFO.openingHours.weekends}</span>
              </li>
              <li className="flex justify-between text-sm font-bold text-accent">
                <span>Jour:</span>
                <span>{COMPANY_INFO.openingHours.emergency}</span>
              </li>
            </ul>
            
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg">
              <Shield className="w-8 h-8 text-accent shrink-0" />
              <div className="text-xs text-blue-100">
                <p className="font-bold text-white">Behörig elinstallatör</p>
                <p>Registrerad hos Elsäkerhetsverket</p>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-white/10" />

        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-blue-200">
          <div>
            © {currentYear} {COMPANY_INFO.legalName}. Org.nr: {COMPANY_INFO.orgNumber}
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to={ROUTE_PATHS.PRIVACY} className="hover:text-accent transition-colors">Integritetspolicy</Link>
            <Link to={ROUTE_PATHS.TERMS} className="hover:text-accent transition-colors">Allmänna villkor</Link>
            <Link to={ROUTE_PATHS.ABOUT} className="hover:text-accent transition-colors">Om oss</Link>
            <Link to={ROUTE_PATHS.CONTACT} className="hover:text-accent transition-colors">Kontakt</Link>
          </div>
          <div className="text-center md:text-right">
            Designad för högsta säkerhet och kvalitet.
          </div>
        </div>
      </div>
    </footer>
  );
};
