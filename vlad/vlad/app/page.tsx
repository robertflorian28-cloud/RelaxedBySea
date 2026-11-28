import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bed, Campfire, Car, CheckCircle, MapPin, ShieldCheck, Sparkle, UsersThree, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { BookingPanel } from "@/components/booking-panel";
import { ContactCta } from "@/components/contact-cta";
import { ConsentAwareMap } from "@/components/consent-aware-map";
import { GuestReviews } from "@/components/guest-reviews";
import { FaqSection } from "@/components/faq-section";
import { HomeMotion } from "@/components/home-motion";
import { RoomCard } from "@/components/room-card";
import { benefits, contact, rooms } from "@/data/site";
import { createPageMetadata } from "@/data/seo";

export const metadata = createPageMetadata({
  title: "Cazare Costinești la 300 m de plajă | Relax by the Sea",
  description: "Cazare în Costinești: camere renovate și camping pentru corturi sau rulote, la 300 m de plajă, cu parcare gratuită și rezervare directă.",
  path: "/",
});

const benefitIcons = [MapPin, Sparkle, ShieldCheck, Car, UsersThree, Campfire];

export default function HomePage() {
  return (
    <HomeMotion>
      <section className="hero">
        <Image className="hero-background" src="/images/hero-black-sea-blue-hour.jpg" alt="" fill priority sizes="100vw" />
        <div className="hero-atmosphere" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-copy">
            <span className="eyebrow"><MapPin size={16} weight="fill" /> Costinești, la 300 m de plajă</span>
            <div className="hero-title-field">
              <h1>Cazare în Costinești, aproape de plajă.</h1>
            </div>
            <p>Camere curate în vilă și camping modern, aproape de Beach, Please!</p>
            <div className="hero-actions">
              <a className="button button-whatsapp" href={`https://wa.me/${contact.phone}?text=${encodeURIComponent("Bună ziua! Doresc să verific disponibilitatea pentru cazare.")}`}><WhatsappLogo size={20} weight="fill" />Verifică pe WhatsApp <ArrowRight size={18} /></a>
              <Link className="button button-secondary" href="/cazare-vila-costinesti/"><Bed size={20} />Vezi camerele</Link>
            </div>
          </div>
        </div>
        <div className="hero-booking"><BookingPanel /></div>
      </section>

      <section className="trust-marquee" aria-label="Facilități principale">
        <div className="trust-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div className="trust-group" key={copy}>
              <span>300 m până la plajă</span><i />
              <span>Parcare gratuită</span><i />
              <span>Camere renovate</span><i />
              <span>Contact direct</span><i />
              <span>Camping modern</span><i />
            </div>
          ))}
        </div>
      </section>

      <section className="section shell">
        <header className="section-heading reveal">
          <span className="eyebrow">Alegeți stilul vacanței</span>
          <h2>Confort în vilă sau libertate sub cerul liber</h2>
          <p>Două opțiuni de cazare, aceeași grijă pentru curățenie, siguranță și un sejur fără complicații.</p>
        </header>
        <div className="stay-grid">
          <Link className="stay-panel reveal" href="/cazare-vila-costinesti/">
            <Image src="/images/villa-featured.jpg" alt="Cameră dublă luminoasă la Relax by the Sea" fill sizes="(max-width: 800px) 100vw, 60vw" />
            <div className="stay-panel-copy">
              <h3>Cazare în vilă</h3>
              <p>Camere recent renovate, cu aer condiționat, televizor, spațiu de depozitare și acces la curte.</p>
              <span className="text-link">Descoperiți vila <ArrowRight size={18} /></span>
            </div>
          </Link>
          <Link className="stay-panel stay-panel-secondary reveal" href="/cazare-camping-costinesti/">
            <Image src="/images/camping-featured.jpg" alt="Foișor și zonă de relaxare în campingul Relax by the Sea" fill sizes="(max-width: 800px) 100vw, 42vw" />
            <div className="stay-panel-copy">
              <h3>Camping modern</h3>
              <p>Loturi pentru corturi și rulote, cu apă, curent, dușuri, foișor și Wi-Fi.</p>
              <span className="text-link">Vedeți facilitățile <ArrowRight size={18} /></span>
            </div>
          </Link>
          <aside className="stay-proof reveal">
            <p>Tot ce contează, fără surprize la sosire.</p>
            <div><strong>Relax by the Sea</strong><span>vacanțe în Costinești</span></div>
            <div><strong>Direct</strong><span>rezervare prin WhatsApp</span></div>
          </aside>
        </div>
      </section>

      <section className="section shell">
        <header className="section-heading reveal">
          <h2 className="editorial-title" aria-label="Camere reale, fără surprize.">
            Camere reale{" "}
            <span className="inline-room-image" aria-hidden="true">
              <Image src="/images/room-2/03.jpg" alt="" fill sizes="150px" />
            </span>
            {" "}fără surprize.
          </h2>
          <p className="word-reveal">
            {"Fotografii reale și informații clare, ca să știți exact ce rezervați înainte să ajungeți.".split(" ").map((word, index) => <span key={`${word}-${index}`}>{word}&nbsp;</span>)}
          </p>
        </header>
        <div className="rooms-list">
          {rooms.map((room, index) => <RoomCard key={room.slug} room={room} featured={index === 0} />)}
        </div>
      </section>

      <section className="section shell">
        <header className="section-heading reveal">
          <span className="eyebrow">De ce Relax by the Sea</span>
          <h2>Detaliile care fac șederea mai ușoară</h2>
        </header>
        <div className="benefits-grid">
          {benefits.map((benefit, index) => {
            const Icon = benefitIcons[index];
            return (
              <article className="benefit reveal" key={benefit.title}>
                <span className="benefit-number"><Icon size={21} weight="bold" /></span>
                <div><h3>{benefit.title}</h3><p>{benefit.text}</p></div>
              </article>
            );
          })}
        </div>
      </section>

      <GuestReviews />

      <section className="section shell">
        <div className="location-section">
          <div className="location-copy reveal">
            <span className="eyebrow"><MapPin size={16} /> O locație practică</span>
            <h2>Retrasă pentru odihnă, aproape de distracție</h2>
            <p>Proprietatea se află pe Str. Henri Coandă nr. 48, la 300 m de plajă și lângă festivalul Beach, Please!</p>
            <div className="location-facts">
              <div><strong>300 m</strong><span>până la plajă</span></div>
              <div><strong>În curte</strong><span>parcare gratuită</span></div>
            </div>
            <a className="button button-secondary" href={`https://maps.google.com/?q=${encodeURIComponent(contact.address)}`}><MapPin size={20} />Deschide în Google Maps</a>
          </div>
          <div className="location-map reveal">
            <ConsentAwareMap address={contact.address} title="Hartă Relax by the Sea, Costinești" />
          </div>
        </div>
      </section>

      <section className="section-tight shell">
        <div className="texture-break reveal">
          <div className="texture-break-copy">
            <CheckCircle size={30} weight="fill" />
            <h2>Mai multe nopți, mai mult timp pentru vacanță</h2>
            <p>Primiți 5% reducere pentru minimum 4 nopți și 10% pentru minimum 7 nopți.</p>
          </div>
        </div>
      </section>

      <FaqSection />

      <ContactCta />
    </HomeMotion>
  );
}
