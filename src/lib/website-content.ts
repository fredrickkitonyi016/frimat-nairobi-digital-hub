import {
  Landmark,
  Palette,
  Printer,
  ShoppingBag,
  Wifi,
  type LucideIcon,
} from "lucide-react";

export type ServiceGroup = {
  kicker: string;
  title: string;
  description: string;
  icon: LucideIcon;
  items: string[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    kicker: "PRINT · COPY · FINISH",
    title: "Printing & documents",
    description: "Get your documents printed, copied, scanned or prepared with care.",
    icon: Printer,
    items: [
      "Black-and-white and color printing",
      "Photocopying and scanning",
      "Lamination and binding",
      "Passport photos",
      "Typesetting and CV writing",
      "Document formatting",
    ],
  },
  {
    kicker: "GUIDED APPLICATIONS",
    title: "Government & e-Citizen",
    description: "Friendly guidance through common government applications and online services.",
    icon: Landmark,
    items: [
      "Passport applications",
      "Police Clearance Certificate (Good Conduct)",
      "Business name registration",
      "KRA PIN registration and tax returns",
      "NTSA services, including logbook and vehicle transfer",
      "HELB loan applications",
      "Huduma Centre application assistance",
    ],
  },
  {
    kicker: "ONLINE · EMAIL · DATA",
    title: "Internet & digital",
    description: "Get connected and get everyday digital tasks moving.",
    icon: Wifi,
    items: [
      "Internet browsing with desktop access",
      "Email account creation and management",
      "Social media setup",
      "Data entry",
      "Basic virtual assistance",
    ],
  },
  {
    kicker: "MADE TO STAND OUT",
    title: "Design & creative",
    description: "Thoughtful design for celebrations, businesses and important moments.",
    icon: Palette,
    items: [
      "Banner design",
      "Wedding invitations",
      "Eulogies and funeral programs",
      "Business cards",
      "Photography at select shops",
    ],
  },
  {
    kicker: "EXTRAS FOR YOUR DAY",
    title: "Retail add-ons",
    description: "Pick up useful everyday essentials while you’re here.",
    icon: ShoppingBag,
    items: ["Airtime", "Stationery", "Books", "Snacks"],
  },
];

export const contactDetails = {
  phone: "0112080125",
  phoneLink: "tel:+254112080125",
  email: "frimattechnologies016@gmail.com",
  city: "Nairobi, Kenya",
  location: "Pipeline, Nairobi, Kenya",
  openingHours: "Monday–Saturday, 8:00 AM–10:00 PM; closed Sundays",
  walkInsNote: "Walk-ins welcome.",
  paymentNote: "M-Pesa and cash accepted.",
  ceo: "Fredrick Kitonyi Kiio",
  whatsapp: "https://wa.me/254112080125",
  tagline: "Connecting Innovation. Delivering Solutions.",
} as const;