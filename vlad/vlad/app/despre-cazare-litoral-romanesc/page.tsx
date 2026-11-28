import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Campfire, Heart, HouseLine, MapPin } from "@phosphor-icons/react/dist/ssr";
import { ContactCta } from "@/components/contact-cta";
import { GuestReviews } from "@/components/guest-reviews";
import { BreadcrumbJsonLd } from "@/components/json-ld";
import { benefits } from "@/data/site";
import { createPageMetadata } from "@/data/seo";

export const metadata = createPageMetadata({
  title: "Despre Relax by the Sea din Costinești",
  description: "Descoperiți Relax by the Sea, o cazare de familie cu vilă și camping în Costinești, la 300 m de plajă și aproape de atracțiile stațiunii.",
  path: "/despre-cazare-litoral-romanesc/",
  image: "/images/hero-gazebo-yard.jpg",
  imageAlt: "Foișorul și curtea Relax by the Sea din Costinești",
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Acasă", path: "/" }, { name: "Despre Relax by the Sea", path: "/despre-cazare-litoral-romanesc/" }]} />
      <section className="page-hero photo-page-hero photo-page-hero-about">
        <Image className="photo-page-hero-background" src="/images/hero-gazebo-yard.jpg" alt="" fill priority sizes="100vw" />
        <div className="page-hero-inner photo-page-hero-inner shell">
          <div>
            <span className="eyebrow"><Heart size={18} weight="fill" /> Afacere de familie</span>
            <h1>Despre Relax by the Sea din Costinești</h1>
            <p>Suntem pregătiți să vă primim în Costinești cu spații curate, recomandări locale și contact direct înainte și în timpul sejurului.</p>
          </div>
        </div>
      </section>
      <section className="section shell">
        <header className="section-heading"><h2>Un singur loc, două moduri de a vă bucura de Costinești</h2></header>
        <div className="stay-grid">
          <Link className="stay-panel" href="/cazare-vila-costinesti/">
            <Image src="/images/room-1/05.jpg" alt="Interiorul vilei Relax by the Sea" fill sizes="(max-width: 800px) 100vw, 60vw" />
            <div className="stay-panel-copy"><HouseLine size={28} /><h3>Cazare în vilă</h3><p>Trei unități modern echipate, cu frigider, televizor și acces la curtea proprietății.</p><span className="text-link">Vedeți camerele <ArrowRight size={18} /></span></div>
          </Link>
          <Link className="stay-panel stay-panel-secondary" href="/cazare-camping-costinesti/">
            <Image src="/images/camping-courtyard.jpg" alt="Curtea și zona de camping Relax by the Sea din Costinești" fill sizes="(max-width: 800px) 100vw, 42vw" />
            <div className="stay-panel-copy"><Campfire size={28} /><h3>Cazare în camping</h3><p>Loturi pentru corturi și rulote, cu dușuri, foișor, grătar, curent și apă.</p><span className="text-link">Vedeți campingul <ArrowRight size={18} /></span></div>
          </Link>
          <div className="stay-image-panel">
            <Image src="/images/gratar.jpg" alt="Grătare și foișor în curtea Relax by the Sea" fill sizes="(max-width: 800px) 100vw, 42vw" />
          </div>
        </div>
      </section>
      <section className="section shell">
        <div className="location-section">
          <div className="page-hero-image"><Image src="/images/room-1/10.jpg" alt="Terasă comună la Relax by the Sea" fill sizes="(max-width: 800px) 100vw, 42vw" /></div>
          <div className="location-copy"><span className="eyebrow"><MapPin size={17} /> Localizare ideală</span><h2>La 300 m de plajă</h2><p>Rămâneți aproape de restaurante, atracții și festivalul Beach, Please!, într-o zonă potrivită pentru odihnă.</p></div>
        </div>
      </section>
      <section className="section-tight shell">
        <header className="section-heading"><h2>De ce ne aleg oaspeții</h2></header>
        <div className="benefits-grid">{benefits.map((benefit, index) => <article className="benefit" key={benefit.title}><span className="benefit-number">{index + 1}</span><div><h3>{benefit.title}</h3><p>{benefit.text}</p></div></article>)}</div>
      </section>
      <GuestReviews />
      <ContactCta />
    </>
  );
}
