import Image from "next/image";
import { EnvelopeSimple, MapPin, Phone, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { BookingPanel } from "@/components/booking-panel";
import { ConsentAwareMap } from "@/components/consent-aware-map";
import { BreadcrumbJsonLd } from "@/components/json-ld";
import { contact } from "@/data/site";
import { createPageMetadata } from "@/data/seo";

export const metadata = createPageMetadata({
  title: "Contact și rezervări cazare Costinești",
  description: "Contactați direct Relax by the Sea pentru disponibilitate și rezervări în Costinești. Telefon și WhatsApp: 0722 507 507.",
  path: "/contact/",
  image: "/images/room-1/10.jpg",
  imageAlt: "Terasă la Relax by the Sea din Costinești",
});

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Acasă", path: "/" }, { name: "Contact și rezervări", path: "/contact/" }]} />
      <section className="page-hero photo-page-hero photo-page-hero-contact">
        <Image className="photo-page-hero-background" src="/images/room-1/10.jpg" alt="" fill priority sizes="100vw" />
        <div className="page-hero-inner photo-page-hero-inner shell">
          <div><span className="eyebrow">Contact direct</span><h1>Contact și rezervări cazare în Costinești</h1><p>Pentru rezervări și informații, scrieți-ne pe WhatsApp sau sunați. Vă răspundem cu disponibilitatea și tariful exact.</p></div>
        </div>
      </section>
      <section className="section shell">
        <div className="contact-layout">
          <div className="contact-details">
            <a href={`https://maps.google.com/?q=${encodeURIComponent(contact.address)}`}><MapPin size={24} weight="bold" /><span><strong>Adresă</strong><br />{contact.address}</span></a>
            <a href={`tel:+${contact.phone}`}><Phone size={24} weight="bold" /><span><strong>Telefon rezervări</strong><br />{contact.phoneDisplay}</span></a>
            <a href={`https://wa.me/${contact.phone}`}><WhatsappLogo size={24} weight="fill" /><span><strong>WhatsApp</strong><br />{contact.phoneDisplay}</span></a>
            <a href={`mailto:${contact.email}`}><EnvelopeSimple size={24} weight="bold" /><span><strong>Email</strong><br />{contact.email}</span></a>
            <p><span /><span><strong>{contact.company}</strong><br />{contact.registry}<br />{contact.cui}</span></p>
          </div>
          <div className="contact-panel"><h2>Verificați disponibilitatea</h2><p>Selectați perioada și numărul de persoane. Mesajul se deschide în WhatsApp, unde îl puteți verifica înainte de trimitere.</p><BookingPanel compact /></div>
        </div>
      </section>
      <section className="section-tight shell"><div className="location-map"><ConsentAwareMap address={contact.address} title="Hartă Relax by the Sea" /></div></section>
    </>
  );
}
