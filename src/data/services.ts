import { Service, CompanyInfo, ServiceArea } from "@/types";
import { IMAGES } from "@/assets/images";

export const SERVICES: Service[] = [
  {
    id: "1",
    title: "Eljour Stockholm",
    slug: "eljour",
    shortDescription: "Akut hjälp dygnet runt vid strömavbrott, kortslutning eller elfel.",
    fullDescription: "Vi erbjuder snabb eljour i hela Stockholm med omnejd. Våra behöriga elektriker är redo dygnet runt för att åtgärda akuta fel som strömavbrott, lukt av bränt från elcentralen eller säkringar som ständigt löser ut. Vi prioriterar säkerhet och snabbhet för att minimera skador i din fastighet.",
    icon: "Zap",
    category: "emergency",
    benefits: [
      "På plats inom 60 minuter",
      "Tillgängliga dygnet runt, 365 dagar om året",
      "Behöriga elektriker för alla typer av akuta fel",
      "Fast pris för framkörning"
    ],
    features: [
      "Felsökning vid strömavbrott",
      "Reparation av trasiga elcentraler",
      "Åtgärder vid vattenskada i elsystem",
      "Säkring av farliga elinstallationer"
    ],
    imageUrl: IMAGES.EMERGENCY_SERVICE_3,
    priceInfo: "Fast jouravgift + löpande timkostnad"
  },
  {
    id: "2",
    title: "Laddbox-installation",
    slug: "laddbox",
    shortDescription: "Säker och effektiv laddning av din elbil hemma med Grön Teknik-avdrag.",
    fullDescription: "Vi installerar framtidens laddlösningar för både privatpersoner, bostadsrättsföreningar och företag. Vi hjälper dig genom hela processen – från val av rätt laddbox till färdig installation och ansökan om Grön Teknik-avdraget som ger dig 50% rabatt på både arbete och material.",
    icon: "BatteryCharging",
    category: "green-energy",
    benefits: [
      "50% Grön Teknik-avdrag direkt på fakturan",
      "Lastbalansering för säker laddning",
      "Certifierade installatörer",
      "Framtidssäker teknik"
    ],
    features: [
      "Installation av Easee, Charge-Amps och Zaptec",
      "Dynamisk lastbalansering",
      "Uppgradering av elcentral vid behov",
      "Genomgång av funktioner med kund"
    ],
    imageUrl: IMAGES.EV_CHARGER_1,
    priceInfo: "Från 6 900 kr efter avdrag"
  },
  {
    id: "3",
    title: "Solceller & Batterilagring",
    slug: "solceller-batteri",
    shortDescription: "Sänk dina elkostnader och bli självförsörjande med solenergi.",
    fullDescription: "Investera i en hållbar framtid med en egen solcellsanläggning. Genom att kombinera solceller med modern batterilagring kan du använda din egenproducerade el även när solen inte lyser. Vi sköter allt från projektering till driftsättning.",
    icon: "Sun",
    category: "green-energy",
    benefits: [
      "Reducerade elkostnader från dag ett",
      "Öka värdet på din fastighet",
      "Stöd för Grön Teknik-avdrag",
      "Minska ditt koldioxidavtryck"
    ],
    features: [
      "Nyckelfärdiga solcellsanläggningar",
      "Smart batterilagring (Huawei, BYD)",
      "Energioptimering av fastigheten",
      "Övervakning via app"
    ],
    imageUrl: IMAGES.SOLAR_PANELS_1
  },
  {
    id: "4",
    title: "Allmänna Elinstallationer",
    slug: "elinstallationer",
    shortDescription: "Allt från köksrenoveringar till nyproduktion och smarta hem.",
    fullDescription: "Oavsett om du ska renovera köket, bygga ut huset eller vill installera ett smart styrsystem (KNX, Plejd) så har vi expertisen. Vi utför alla typer av elarbeten med högsta precision och dokumentation enligt gällande standarder.",
    icon: "Hammer",
    category: "installation",
    benefits: [
      "Auktoriserat elinstallationsföretag",
      "Ansvarsförsäkring via Länsförsäkringar",
      "Tydlig dokumentation",
      "ROT-avdrag för privatpersoner"
    ],
    features: [
      "Byte av elcentral till automatsäkringar",
      "Installation av Plejd-styrsystem",
      "Belysningsplanering och montage",
      "Nätverksinstallationer (LAN)"
    ],
    imageUrl: IMAGES.ELECTRICAL_WORK_6
  }
];

export const COMPANY_INFO: CompanyInfo = {
  name: "ElektroTech Stockholm",
  legalName: "ElektroTech Stockholm AB",
  orgNumber: "559000-0000",
  address: {
    street: "Elektrikervägen 12",
    zipCode: "113 50",
    city: "Stockholm"
  },
  phone: "08-123 45 67",
  emergencyPhone: "08-123 45 99",
  email: "info@elektrotech.se",
  openingHours: {
    weekdays: "07:00 - 17:00",
    weekends: "Stängt (Jour öppen)",
    emergency: "Dygnet runt (24/7)"
  },
  socials: {
    facebook: "https://facebook.com/elinstallationsthlm",
    instagram: "https://instagram.com/elinstallationsthlm",
    linkedin: "https://linkedin.com/company/el-installation-sthlm"
  }
};

export const SERVICE_AREAS: ServiceArea[] = [
  {
    name: "Stockholm City",
    description: "Vi täcker hela innerstaden inklusive Norrmalm, Östermalm, Vasastan, Kungsholmen och Södermalm.",
    popularLocations: ["Östermalm", "Vasastan", "Södermalm", "Kungsholmen"]
  },
  {
    name: "Västerort",
    description: "Snabba inställelsetider i Bromma, Hässelby, Vällingby och Spånga.",
    popularLocations: ["Bromma", "Spånga", "Vällingby"]
  },
  {
    name: "Norrort",
    description: "Vi utför dagligen uppdrag i Danderyd, Täby, Sollentuna och Upplands Väsby.",
    popularLocations: ["Täby", "Danderyd", "Sollentuna", "Solna"]
  },
  {
    name: "Söderort",
    description: "Hela vägen från Nacka till Huddinge, Tyresö och Botkyrka.",
    popularLocations: ["Nacka", "Huddinge", "Älvsjö", "Tyresö"]
  }
];