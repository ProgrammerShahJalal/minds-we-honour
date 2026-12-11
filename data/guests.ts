export type GuestStatus = "Upcoming" | "Recorded" | "Published";

export type Guest = {
  slug: string;
  name: string;
  role: string;
  company: string;
  location: string;
  localTime: string;
  intro: string;
  date: string;
  time: string;
  duration: string;
  format: string;
  status: GuestStatus;
  topics: string[];
  clipUrl?: string;
  link?: string;
};

export const guests: Guest[] = [
  {
    slug: "marcel-comeau",
    name: "Marcel Comeau",
    role: "Founder and CEO",
    company: "TerraXOJ",
    location: "Kelowna, British Columbia, Canada",
    localTime: "9:00 AM",
    date: "Sunday, 13 December 2026",
    time: "9:00 AM Kelowna time and 10:00 PM Dhaka time",
    duration: "About 25 minutes",
    format: "Google Meet",
    status: "Upcoming",
    intro:
      "Marcel brings around 30 years of construction and hands-on problem solving, and is building TerraXOJ from human-first footwear into a wider ecosystem.",
    topics: [
      "Around 30 years of construction and hands-on problem solving",
      "Building TerraXOJ from human-first footwear into a wider ecosystem",
      "Build. Test. Learn. Improve.",
      "Turning pain into purpose",
      "Founding Builders philosophy",
      "People Helping People",
      "Advice for someone starting with a big dream and a small budget",
      "How people and organizations can become part of the TerraXOJ ecosystem",
    ],
  },
];

export function getUpcomingGuest(): Guest | undefined {
  return guests.find((guest) => guest.status === "Upcoming");
}
