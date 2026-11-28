import Image from "next/image";
import { Campfire, Drop, Lightning, ShieldCheck, Shower, Tent, WifiHigh } from "@phosphor-icons/react/dist/ssr";
import { BookingPanel } from "@/components/booking-panel";
import { ContactCta } from "@/components/contact-cta";
import { BreadcrumbJsonLd } from "@/components/json-ld";
import { campingAmenities } from "@/data/site";
import { createPageMetadata } from "@/data/seo";

export const metadata = createPageMetadata({
  title: "Camping Costinești pentru corturi și rulote",
  description: "Camping în Costinești pentru corturi și rulote, cu apă, curent, Wi-Fi, dușuri, foișor, grătar și parcare, aproape de plajă.",
  path: "/cazare-camping-costinesti/",
  image: "/images/gratar.jpg",
  imageAlt: "Foișor și grătare la camping Relax by the Sea",
});

const icons = [Shower, Tent, Campfire, Lightning, Drop, WifiHigh, Drop, ShieldCheck];

export default function CampingPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Acasă", path: "/" }, { name: "Camping Costinești", path: "/cazare-camping-costinesti/" }]} />
      <section className="page-hero photo-page-hero photo-page-hero-camping">
        <Image className="photo-page-hero-background" src="/images/gratar.jpg" alt="" fill priority sizes="100vw" />
        <div className="page-hero-inner photo-page-hero-inner shell">
          <div>
            <span className="eyebrow"><Tent size={18} /> Camping Costinești</span>
            <h1>Camping în Costinești pentru corturi și rulote</h1>
            <p>Loturi moderne pentru corturi și rulote, cu facilități complete și o zonă de relaxare atent întreținută.</p>
          </div>
        </div>
      </section>
      <section className="section shell">
        <header className="section-heading"><h2>Facilitățile campingului</h2><p>Campingul a fost adăugat în 2024 pentru oaspeții care călătoresc cu cortul sau rulota.</p></header>
        <div className="benefits-grid">
          {campingAmenities.map((item, index) => {
            const Icon = icons[index];
            return <article className="benefit reveal" key={item}><span className="benefit-number"><Icon size={21} weight="bold" /></span><div><h3>{item.split(",")[0]}</h3><p>{item}</p></div></article>;
          })}
        </div>
      </section>
      <section className="section-tight shell">
        <div className="contact-layout">
          <div><span className="eyebrow">Tarife camping</span><h2>Tarifele sunt disponibile în curând</h2><p>Pentru oferta actuală pentru cort sau rulotă, trimiteți perioada și numărul de persoane.</p></div>
          <BookingPanel compact roomName="Camping" />
        </div>
      </section>
      <ContactCta title="Rezervați un loc în camping" text="Spuneți-ne dacă veniți cu cortul sau rulota. Vă răspundem cu disponibilitatea și toate detaliile." />
    </>
  );
}
