import Image from "next/image";
import { Bed, Car, Fan, ForkKnife, Shower, TelevisionSimple, WifiHigh } from "@phosphor-icons/react/dist/ssr";
import { ContactCta } from "@/components/contact-cta";
import { BreadcrumbJsonLd } from "@/components/json-ld";
import { RoomCard } from "@/components/room-card";
import { rooms } from "@/data/site";
import { createPageMetadata } from "@/data/seo";

export const metadata = createPageMetadata({
  title: "Cazare vilă Costinești la 300 m de plajă",
  description: "Camere duble și cvadruplă în Costinești, cu aer condiționat, Wi-Fi, parcare gratuită și acces la curte, la 300 m de plajă.",
  path: "/cazare-vila-costinesti/",
  image: "/images/villa-featured.jpg",
  imageAlt: "Cameră dublă în vila Relax by the Sea din Costinești",
});

const facilities = [
  [Fan, "Aer condiționat"],
  [WifiHigh, "Internet wireless"],
  [TelevisionSimple, "Televizor"],
  [Shower, "Băi renovate"],
  [Car, "Parcare gratuită"],
  [ForkKnife, "Foișor și grătar"],
] as const;

export default function VillaPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Acasă", path: "/" }, { name: "Cazare în vilă Costinești", path: "/cazare-vila-costinesti/" }]} />
      <section className="page-hero photo-page-hero photo-page-hero-villa">
        <Image className="photo-page-hero-background" src="/images/villa-featured.jpg" alt="" fill priority sizes="100vw" />
        <div className="page-hero-inner photo-page-hero-inner shell">
          <div>
            <span className="eyebrow"><Bed size={17} /> Cazare Vilă Costinești</span>
            <h1>Cazare în vilă la Costinești, la 300 m de plajă</h1>
            <p>Vila noastră este aproape de plajă și de Beach, Please! Oferim camere duble și o cameră cvadruplă, recent renovate.</p>
          </div>
        </div>
      </section>
      <section className="section shell">
        <header className="section-heading"><h2>Alegeți camera potrivită</h2><p>Fiecare pagină include fotografii reale, capacitate, tipul băii și toate facilitățile disponibile.</p></header>
        <div className="rooms-list">{rooms.map((room) => <RoomCard key={room.slug} room={room} />)}</div>
      </section>
      <section className="section-tight shell">
        <header className="section-heading"><span className="eyebrow">Facilități incluse</span><h2>Tot ce aveți nevoie pentru un sejur simplu</h2></header>
        <div className="amenities-grid">
          {facilities.map(([Icon, label]) => <div className="amenity" key={label}><Icon size={24} weight="bold" /><span>{label}</span></div>)}
        </div>
      </section>
      <ContactCta title="Rezervați o cameră în vilă" text="Trimiteți perioada și numărul de persoane. Vă confirmăm direct camera disponibilă și tariful." />
    </>
  );
}
