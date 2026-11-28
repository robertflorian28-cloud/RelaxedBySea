import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Bed, CheckCircle, Clock, HouseLine, ShieldCheck, Shower, UsersThree, XCircle } from "@phosphor-icons/react/dist/ssr";
import { BookingPanel } from "@/components/booking-panel";
import { ContactCta } from "@/components/contact-cta";
import { Gallery } from "@/components/gallery";
import { JsonLd } from "@/components/json-ld";
import { rooms } from "@/data/site";
import { absoluteUrl, createPageMetadata, siteUrl } from "@/data/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const room = rooms.find((item) => item.slug === slug);
  if (!room) return {};
  const conciseRoomName = room.name.replace(" cu baie", " baie");
  return createPageMetadata({
    title: `${conciseRoomName} Costinești`,
    description: `${room.name} la Relax by the Sea în Costinești, pentru maximum ${room.guests} persoane, cu ${room.bathroom.toLowerCase()}, Wi-Fi, aer condiționat și parcare.`,
    path: `/cazare/${room.slug}/`,
    image: room.images[0],
    imageAlt: `${room.name} la Relax by the Sea, Costinești`,
  });
}

export default async function RoomPage({ params }: Props) {
  const { slug } = await params;
  const room = rooms.find((item) => item.slug === slug);
  if (!room) notFound();

  const roomPath = `/cazare/${room.slug}/`;
  const roomUrl = absoluteUrl(roomPath);
  const roomSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HotelRoom",
        "@id": `${roomUrl}#camera`,
        identifier: room.slug,
        name: room.name,
        description: `${room.intro} ${room.body}`,
        url: roomUrl,
        image: room.images.map((image) => absoluteUrl(image)),
        occupancy: {
          "@type": "QuantitativeValue",
          maxValue: room.guests,
          unitText: "persoane",
        },
        numberOfRooms: room.rooms,
        numberOfBathroomsTotal: room.bathrooms,
        amenityFeature: [...room.amenities, ...room.locationAmenities].map((name) => ({
          "@type": "LocationFeatureSpecification",
          name,
          value: true,
        })),
        containedInPlace: { "@id": `${siteUrl}/#cazare` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Acasă", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Cazare în vilă Costinești", item: absoluteUrl("/cazare-vila-costinesti/") },
          { "@type": "ListItem", position: 3, name: room.name, item: roomUrl },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={roomSchema} />
      <section className="section-tight shell">
        <Gallery images={room.images} title={room.name} />
        <div className="room-layout">
          <article className="room-content">
            <div className="detail-bar">
              <span><UsersThree size={20} />{room.guests} persoane</span>
              <span><Bed size={20} />{room.rooms} {room.rooms === 1 ? "cameră" : "camere"}</span>
              <span><Shower size={20} />{room.bathroom}</span>
            </div>
            <h1>{room.name} în Costinești</h1>
            <p>{room.intro}</p>
            <p>{room.body}</p>
            <section>
              <h2>Detalii cazare</h2>
              <div className="amenities-grid">{room.details.map((item, index) => <div className="amenity" key={item}>{index < 2 ? <Clock size={22} /> : <HouseLine size={22} />}<span>{item}</span></div>)}</div>
            </section>
            <section>
              <h2>Facilități în cameră</h2>
              <div className="amenities-grid">{room.amenities.map((item) => <div className="amenity" key={item}><CheckCircle size={22} weight="fill" /><span>{item}</span></div>)}</div>
            </section>
            <section>
              <h2>Facilități la proprietate</h2>
              <div className="amenities-grid">{room.locationAmenities.map((item) => <div className="amenity" key={item}><ShieldCheck size={22} weight="fill" /><span>{item}</span></div>)}</div>
            </section>
            <section>
              <h2>Reguli</h2>
              <div className="amenities-grid">{room.rules.map((item) => <div className="amenity" key={item}>{item.includes("acceptați") && !item.includes("nu") ? <CheckCircle size={22} weight="fill" /> : <XCircle size={22} />}<span>{item}</span></div>)}</div>
            </section>
          </article>
          <aside className="room-sidebar">
            <div className="contact-panel"><h2>Verificați camera</h2><p>Selectați perioada și numărul de persoane. Cererea se deschide în WhatsApp.</p><BookingPanel compact roomName={room.name} /></div>
          </aside>
        </div>
      </section>
      <ContactCta title={`Rezervați ${room.shortName.toLowerCase()}`} text="Trimiteți perioada dorită și vă confirmăm disponibilitatea și tariful exact." />
    </>
  );
}
