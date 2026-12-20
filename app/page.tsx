import Agenda from "@/components/Agenda";
import DemoForm from "@/components/DemoForm";
import Hero from "@/components/Hero";
import JoyaOculta from "@/components/JoyaOculta";
import MoreSections from "@/components/MoreSections";
import Roster from "@/components/Roster";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import Studio from "@/components/Studio";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <Hero />
        <DemoForm />
        <Studio />
        {/* only while an event is coming */}
        <Agenda />
        {/* Mundial de Tiraderas: off the page since 2026-12-10 (the tournament is over). Bring <Tiraderas /> back here as a section when the team asks. */}
        <JoyaOculta />
        <Roster />
        {/* folded rows: Nuestro equipo, Apoya a Forest */}
        <MoreSections />
      </main>
      <SiteFooter />
    </>
  );
}
