import Agenda from "@/components/Agenda";
import Tiraderas from "@/components/Tiraderas";
import DemoForm from "@/components/DemoForm";
import FollowUs from "@/components/FollowUs";
import FuturasPromesas from "@/components/FuturasPromesas";
import ForgeProcess from "@/components/ForgeProcess";
import Hero from "@/components/Hero";
import JoyaOculta from "@/components/JoyaOculta";
import KickSection from "@/components/KickSection";
import Releases from "@/components/Releases";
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
        <Releases />
        <Tiraderas />
        <FuturasPromesas />
        <Agenda />
        <Trending />
        <Roster />
        <TopSongs />
        <Streamers />
        <KickSection />
        <ForgeProcess />
        <Support />
        <Studio />
        <DemoForm />
        <FollowUs />
        <Team />
      </main>
      <SiteFooter />
    </>
  );
}
