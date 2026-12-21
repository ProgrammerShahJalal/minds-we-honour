export const site = {
  name: "Minds We Honour",
  tagline: "Conversations by Shah Jalal",
  headline: "Real conversations. Real journeys. Real lessons.",
  description:
    "Minds We Honour is a small series of relaxed 25-minute conversations with founders, business owners and interesting people, hosted by Md Shah Jalal.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  email: "shah.jalal.ju.bd@gmail.com",
  whatsappNumber: "+8801303856860",
  whatsapp:
    "https://wa.me/8801303856860?text=Hi%20Shah%20Jalal%2C%20I%20would%20like%20to%20suggest%20a%20guest%20for%20Minds%20We%20Honour.",
  mailto:
    "mailto:shah.jalal.ju.bd@gmail.com?subject=Guest%20suggestion%20for%20Minds%20We%20Honour",
  host: {
    name: "Md Shah Jalal",
    role: "Software Engineer and Founder, SiteReady",
    location: "Dhaka, Bangladesh",
    city: "Dhaka",
    shortLocation: "Dhaka, Bangladesh",
    localTime: "Bangladesh",
    timeZone: "Dhaka time",
    bio: "I help growing businesses win customers and run smoother with websites, web apps, and custom software. Through Minds We Honour, I want to learn from people building meaningful work and share their stories with others.",
    headline:
      "Software Engineer | Helping growing businesses win customers and run smoother with websites, web apps and custom software | 30+ projects, 14 countries",
    photoSlug: "md-shah-jalal-v2",
    linkedin: "https://www.linkedin.com/in/ProgrammerShahJalal/",
    website: "https://shah-jalal.netlify.app",
    siteready: "https://sitereadybd.vercel.app",
    stats: [
      { value: 4.5, suffix: "+", label: "Years building software" },
      { value: 30, suffix: "+", label: "Projects delivered" },
      { value: 14, suffix: "", label: "Countries worldwide" },
    ],
  },
  socials: {
    linkedin: "https://www.linkedin.com/in/ProgrammerShahJalal/",
    linkedinPage: "https://www.linkedin.com/company/minds-we-honour/",
    facebook: "https://www.facebook.com/shahjalal.programmer/",
    instagram: "https://www.instagram.com/shahjalal.programmer/",
    youtube: "https://www.youtube.com/@shahjalal_programmer/",
  },
} as const;

export type Site = typeof site;
