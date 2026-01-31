import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { COMPANY_INFO } from '@/data/services';
import { Shield, Lock, Eye, Scale, Mail, MapPin } from 'lucide-react';

const Privacy: React.FC = () => {
  const lastUpdated = "2024-05-20";

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow pt-32 pb-20">
        <div className="container-custom max-w-4xl">
          <header className="mb-12 border-b pb-8">
            <h1 className="text-4xl font-bold mb-4">Integritetspolicy</h1>
            <p className="text-muted-foreground">
              Senast uppdaterad: {lastUpdated}
            </p>
          </header>

          <div className="prose prose-blue max-w-none space-y-12 text-slate-700">
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Shield className="text-primary h-6 w-6" />
                <h2 className="text-2xl font-bold m-0">Inledning</h2>
              </div>
              <p>
                Vi på <strong>{COMPANY_INFO.legalName}</strong> värnar om din personliga integritet och strävar efter att skydda dina personuppgifter på bästa sätt. Denna policy beskriver hur vi samlar in, använder och skyddar din information i enlighet med dataskyddsförordningen (GDPR).
              </p>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <Eye className="text-primary h-6 w-6" />
                <h2 className="text-2xl font-bold m-0">Vilka uppgifter samlar vi in?</h2>
              </div>
              <p>
                När du kontaktar oss via webbplatsen, telefon eller e-post kan vi samla in följande personuppgifter:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Namn och kontaktinformation (adress, e-post, telefonnummer)</li>
                <li>Fastighetsbeteckning (vid elinstallationer och ROT-avdrag)</li>
                <li>Information om ditt ärende eller din förfrågan</li>
                <li>Teknisk data (IP-adress, cookies) för att förbättra webbplatsupplevelsen</li>
              </ul>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <Scale className="text-primary h-6 w-6" />
                <h2 className="text-2xl font-bold m-0">Varför behandlar vi dina uppgifter?</h2>
              </div>
              <p>
                Vi behandlar dina personuppgifter för följande ändamål:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>För att kunna besvara offertförfrågningar och tillhandahålla våra tjänster.</li>
                <li>För att administrera kundförhållandet och fakturering.</li>
                <li>För att hantera ROT-avdrag gentemot Skatteverket.</li>
                <li>För att uppfylla rättsliga förpliktelser (t.ex. bokföringslagen).</li>
              </ul>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <Lock className="text-primary h-6 w-6" />
                <h2 className="text-2xl font-bold m-0">Hur länge sparar vi uppgifterna?</h2>
              </div>
              <p>
                Vi sparar dina uppgifter endast så länge det är nödvändigt för att utföra våra åtaganden gentemot dig eller så länge som lagen kräver det. Bokföringsunderlag sparas i sju år enligt gällande lagstiftning.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Dina rättigheter</h2>
              <p>
                Du har rätt att när som helst begära information om vilka personuppgifter vi har sparade om dig. Om dina uppgifter är felaktiga, ofullständiga eller ovidkommande kan du begära att få dem rättade eller raderade.
              </p>
              <div className="bg-blue-50 p-6 rounded-xl mt-6">
                <h3 className="text-lg font-bold mb-2">Sammanfattning av dina rättigheter:</h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Rätt till tillgång (registerutdrag)</li>
                  <li>Rätt till rättelse</li>
                  <li>Rätt till radering ("rätten att bli bortglömd")</li>
                  <li>Rätt till begränsning av behandling</li>
                  <li>Rätt att invända mot behandling</li>
                </ul>
              </div>
            </section>

            <section className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
              <h2 className="text-2xl font-bold mb-6">Kontakta oss</h2>
              <p className="mb-6">
                Om du har frågor om hur vi hanterar dina personuppgifter eller vill utöva dina rättigheter, är du välkommen att kontakta oss:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <Mail className="text-primary mt-1" />
                  <div>
                    <p className="font-bold">E-post</p>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="text-primary hover:underline">
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="text-primary mt-1" />
                  <div>
                    <p className="font-bold">Postadress</p>
                    <p className="text-sm">
                      {COMPANY_INFO.legalName}<br />
                      {COMPANY_INFO.address.street}<br />
                      {COMPANY_INFO.address.zipCode} {COMPANY_INFO.address.city}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4">Cookies</h2>
              <p>
                Vår webbplats använder cookies för att förbättra funktionaliteten och din användarupplevelse. Du kan själv styra användningen av cookies via inställningarna i din webbläsare.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Privacy;