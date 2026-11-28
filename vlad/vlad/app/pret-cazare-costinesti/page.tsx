import Image from "next/image";
import { CalendarCheck, CheckCircle, Percent, Tent } from "@phosphor-icons/react/dist/ssr";
import { ContactCta } from "@/components/contact-cta";
import { BreadcrumbJsonLd } from "@/components/json-ld";
import { villaRates } from "@/data/site";
import { createPageMetadata } from "@/data/seo";

export const metadata = createPageMetadata({
  title: "Prețuri cazare Costinești, tarife și oferte",
  description: "Consultați prețurile pentru cazare în Costinești: camere duble și cvadruplă, tarife pe perioade și reduceri pentru sejururi de 4 sau 7 nopți.",
  path: "/pret-cazare-costinesti/",
  image: "/images/epava-costinesti.jpg",
  imageAlt: "Epava Evanghelia văzută de pe litoralul din Costinești",
});

export default function RatesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Acasă", path: "/" }, { name: "Prețuri cazare Costinești", path: "/pret-cazare-costinesti/" }]} />
      <section className="page-hero photo-page-hero photo-page-hero-rates">
        <Image className="photo-page-hero-background" src="/images/epava-costinesti.jpg" alt="" fill priority sizes="100vw" />
        <div className="page-hero-inner photo-page-hero-inner shell">
          <div><span className="eyebrow"><CalendarCheck size={18} /> Tarife și oferte</span><h1>Tarife cazare Costinești pentru vilă și camping</h1><p>Tarifele diferă în funcție de perioadă. Reducerile pentru sejururi mai lungi se aplică ambelor tipuri de cazare.</p></div>
        </div>
      </section>
      <section className="section shell">
        <div className="rates-grid">
          <div className="rate-card">
            <h2>Tarife vilă</h2>
            <div className="rate-head"><span>Perioadă</span><span>Zile</span><span>Cvadruplă</span><span>Dublă</span></div>
            {villaRates.map((rate) => <div className="rate-row" key={`${rate.period}-${rate.weekday}`}><strong>{rate.period}</strong><span>{rate.weekday}</span><span>{rate.quad}</span><span>{rate.double}</span></div>)}
            <p className="legal-note">Prețurile sunt exprimate în lei, pentru o cameră și o noapte, și includ taxele obligatorii aplicabile consumatorului. Prețul total al sejurului este confirmat în scris înainte de plata avansului.</p>
          </div>
          <aside className="discount-box">
            <Percent size={34} weight="bold" />
            <h2>Stați mai mult și plătiți mai puțin</h2>
            <p>Reducerea se aplică la costul total al cazării.</p>
            <div className="discount-items"><div><strong>5%</strong><span>minimum 4 nopți</span></div><div><strong>10%</strong><span>minimum 7 nopți</span></div></div>
            <p><CheckCircle size={18} weight="fill" /> Accesul la grătar și lemnele sunt incluse.</p>
          </aside>
        </div>
      </section>
      <section className="section-tight shell">
        <div className="contact-layout"><div><span className="eyebrow"><Tent size={18} /> Camping</span><h2>Tarife pentru cort și rulotă</h2><p>Tarifele sunt disponibile în curând. Contactați-ne pentru oferta actuală și disponibilitate.</p></div><div className="contact-panel"><h2>Plată și rezervare</h2><p>Rezervarea necesită un avans egal cu prima noapte. Restul se achită prin transfer bancar sau numerar la locație.</p></div></div>
      </section>
      <ContactCta title="Doriți un tarif pentru perioada dvs.?" text="Trimiteți datele sejurului și numărul de persoane. Vă răspundem cu totalul și disponibilitatea." />
    </>
  );
}
