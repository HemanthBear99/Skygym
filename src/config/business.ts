type Plan = {
  name: string;
  price: string;
  duration: string;
  benefits: string[];
  featured: boolean;
  active: boolean;
};
const googlePlaceId = "ChIJn-AT2DMXNDoRXd7MVnTwclY";
export const business = {
  businessName: "Sky Gym",
  tagline: "Get Fit In Skygym",
  location: "Kothagudem",
  address: "Vidyanagar Colony, Babucamp",
  landmark: "Near GV Mall",
  region: "Telangana",
  postal: "507101",
  phone: "+919949891230",
  phoneDisplay: "+91 99498 91230",
  instagram: "https://www.instagram.com/skygym_08/",
  googlePlaceId,
  googleMaps:
    "https://www.google.com/maps/search/?api=1&query=Sky+Gym+Kothagudem&query_place_id=" +
    googlePlaceId,
  whatsapp: "https://wa.me/919949891230",
  whatsappEnabled: false,
  openingHours: null as string | null,
  membershipPlans: [] as Plan[],
  trainers: [] as { name: string; bio: string }[],
  reviews: [] as { author: string; text: string }[],
  facilities: null,
  demoMode: true,
  agencyName: "TechBridge Solutions",
  showAgencyCredit: true,
  canonical: "",
  title: "Sky Gym Kothagudem | Fitness Centre Near GV Mall",
  description:
    "Explore Sky Gym near GV Mall in Kothagudem. Find directions and enquire about your fitness goals and membership.",
};
export const phone = "tel:" + business.phone;
