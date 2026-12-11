import Agenda from "@/components/Agenda";
import DemoForm from "@/components/DemoForm";
import FollowUs from "@/components/FollowUs";
import Hero from "@/components/Hero";
import JoyaOculta from "@/components/JoyaOculta";
import KickSection from "@/components/KickSection";
import Roster from "@/components/Roster";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import Studio from "@/components/Studio";
import Support from "@/components/Support";
import Team from "@/components/Team";
import Streamers from "@/components/Streamers";
import TopSongs from "@/components/TopSongs";
import Trending from "@/components/Trending";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <Hero />
        <JoyaOculta />
        {/* Mundial de Tiraderas: off the page since 2026-12-10 (the tournament is over; the champion leads the hero). Bring <Tiraderas /> back here as a section when the team asks. */}
        <Agenda />
        <Roster />
        <Trending />
        <TopSongs />
        <Studio />
        <KickSection />
        <Streamers />
        <DemoForm />
        <Support />
        <FollowUs />
        <Team />
      </main>
      <SiteFooter />
    </>
  );
}
