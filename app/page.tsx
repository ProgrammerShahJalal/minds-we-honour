import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { HowItWorks } from "@/components/HowItWorks";
import { UpcomingConversation } from "@/components/UpcomingConversation";
import { Guests } from "@/components/Guests";
import { MeetHost } from "@/components/MeetHost";
import { ForFutureGuests } from "@/components/ForFutureGuests";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <About />
      <HowItWorks />
      <UpcomingConversation />
      <Guests />
      <MeetHost />
      <ForFutureGuests />
      <FAQ />
      <Contact />
    </main>
  );
}
