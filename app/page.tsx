import { DemoBadge } from "@/components/demo-badge";
import { TopBar } from "@/components/top-bar";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { Features } from "@/components/features";
import { Team } from "@/components/team";
import { Gallery } from "@/components/gallery";
import { Testimonials } from "@/components/testimonials";
import { Reservation } from "@/components/reservation";
import { Location } from "@/components/location";
import { Footer } from "@/components/footer";
import { WhatsAppFloat, MobileBar } from "@/components/floating";

export default function Home() {
  return (
    <main className="min-h-[100dvh] bg-parchment-100">
      <DemoBadge />
      <TopBar />
      <Header />
      <Hero />
      <Services />
      <Features />
      <Team />
      <Gallery />
      <Testimonials />
      <Reservation />
      <Location />
      <Footer />
      <WhatsAppFloat />
      <MobileBar />
    </main>
  );
}
