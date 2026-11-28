import Link from "next/link";
import { contact } from "@/data/site";
import { createPageMetadata } from "@/data/seo";

export const metadata = createPageMetadata({
  title: "Termeni și condiții",
  description: "Termenii de rezervare, plată, anulare și utilizare a serviciilor de cazare oferite de Relax by the Sea în Costinești.",
  path: "/termeni-si-conditii/",
  index: false,
});

export default function TermsPage() {
  return (
    <article className="legal-page">
      <h1>Termeni și condiții</h1>
      <p><strong>Ultima actualizare:</strong> 13 septembrie 2026</p>
      <p>
        Acești termeni descriu utilizarea site-ului relaxbythesea.fun și condițiile
        generale în care sunt solicitate și confirmate serviciile de cazare. Condițiile
        individuale comunicate și acceptate în scris la confirmarea rezervării completează
        prezentul document.
      </p>

      <h2>1. Operatorul și datele de contact</h2>
      <p>
        <strong>Denumire comercială:</strong> Relax by the Sea<br />
        <strong>Operator economic:</strong> {contact.company}<br />
        <strong>Registrul Comerțului:</strong> {contact.registry}<br />
        <strong>Cod unic de înregistrare:</strong> {contact.cui}<br />
        <strong>Locația serviciilor de cazare:</strong> {contact.address}<br />
        <strong>Telefon:</strong> <a href={`tel:+${contact.phone}`}>{contact.phoneDisplay}</a><br />
        <strong>Email:</strong> <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </p>

      <h2>2. Rolul site-ului și formarea rezervării</h2>
      <p>
        Site-ul prezintă proprietatea și permite trimiterea unei cereri de disponibilitate
        prin WhatsApp, telefon sau email. Completarea datelor și deschiderea WhatsApp nu
        reprezintă o rezervare automată și nu implică o plată pe site.
      </p>
      <p>
        Rezervarea devine fermă numai după ce operatorul comunică în scris tipul de cazare,
        perioada, numărul de oaspeți, prețul total, condițiile de anulare și plata avansului,
        dacă acesta este solicitat, iar clientul confirmă oferta.
      </p>

      <h2>3. Servicii, capacitate și informații</h2>
      <p>
        Sunt oferite camere în vilă și locuri de camping. Dotările, capacitatea și regulile
        aplicabile fiecărui spațiu sunt descrise în paginile dedicate. Imaginile sunt
        informative și prezintă proprietatea; pot exista modificări rezonabile de decor sau
        amplasare care nu reduc caracteristicile esențiale ale serviciului.
      </p>

      <h2>4. Prețuri, avans și plată</h2>
      <p>
        Tarifele publicate sunt exprimate în lei, pe cameră și noapte, și includ taxele
        obligatorii aplicabile consumatorului, dacă nu se precizează expres altfel. Prețul
        total pentru perioada solicitată, inclusiv orice cost obligatoriu, este comunicat
        înaintea confirmării și a plății. Nu există plăți efectuate direct prin acest site.
      </p>
      <p>
        Plata se poate face prin transfer bancar sau numerar la locație, conform confirmării
        scrise. Pentru rezervări se poate solicita un avans egal cu valoarea primei nopți;
        restul se achită conform ofertei confirmate. Clientul nu trebuie să plătească într-un
        cont care nu a fost comunicat prin datele oficiale ale operatorului.
      </p>

      <h2>5. Anulare și modificare</h2>
      <p>
        Pentru anulările comunicate cu mai puțin de 7 zile calendaristice înainte de check-in,
        avansul nu se restituie. Modificarea este gratuită dacă este solicitată cu mai mult de
        7 zile înainte și există disponibilitate; ulterior, poate fi percepută valoarea primei
        nopți. Condiția exactă este reiterată în oferta individuală înainte de confirmare.
      </p>
      <p>
        Dreptul general de retragere în 14 zile nu se aplică serviciilor de cazare furnizate
        la o dată sau într-o perioadă determinată. Drepturile legale care nu pot fi limitate
        prin contract rămân neafectate.
      </p>

      <h2>6. Sosire, plecare și reguli</h2>
      <p>
        Check-in-ul se face între 14:00 și 00:00, iar check-out-ul între 10:00 și 11:00,
        dacă nu este convenit altfel în scris. Capacitatea maximă comunicată pentru spațiul
        rezervat trebuie respectată. Animalele de companie și petrecerile nu sunt permise,
        iar fumatul este interzis în camere.
      </p>
      <p>
        Oaspeții trebuie să folosească bunurile și facilitățile cu grijă și răspund pentru
        prejudiciile pe care le provoacă din culpă. În cazul încălcării grave a regulilor,
        al punerii în pericol a persoanelor sau al tulburării repetate a liniștii, operatorul
        poate înceta sejurul, cu respectarea legislației aplicabile și a circumstanțelor concrete.
      </p>

      <h2>7. Reclamații și soluționarea litigiilor</h2>
      <p>
        Pentru orice problemă, contactați mai întâi operatorul la {contact.email} sau la
        {" "}<a href={`tel:+${contact.phone}`}>{contact.phoneDisplay}</a>, menționând rezervarea
        și situația reclamată. Vom răspunde în cel mai scurt timp posibil, de regulă în cel
        mult 30 de zile.
      </p>
      <p>
        Consumatorii pot contacta <a href="https://anpc.ro/" target="_blank" rel="noopener noreferrer">Autoritatea Națională pentru Protecția Consumatorilor</a> sau
        pot utiliza platforma de <a href="https://reclamatiisal.anpc.ro/" target="_blank" rel="noopener noreferrer">soluționare alternativă a litigiilor (SAL)</a>.
        Telefonul Consumatorului este 021 9551.
      </p>

      <h2>8. Răspundere</h2>
      <p>
        Operatorul răspunde pentru prestarea serviciilor potrivit confirmării și legii.
        Nicio prevedere nu exclude sau limitează răspunderea ori drepturile consumatorului
        care nu pot fi excluse prin lege. Operatorul nu răspunde pentru situații produse
        exclusiv din culpa oaspetelui, pentru informații incorecte furnizate de acesta sau
        pentru evenimente de forță majoră, în limitele legii.
      </p>

      <h2>9. Proprietate intelectuală și recenzii</h2>
      <p>
        Textele, designul și fotografiile proprii nu pot fi reutilizate comercial fără acord.
        Fragmentele de recenzii sunt marcate cu sursa publică și rămân atribuite autorilor și
        platformelor respective. Un autor poate solicita corectarea sau eliminarea unui
        fragment folosind datele de contact de mai sus.
      </p>

      <h2>10. Date personale și servicii externe</h2>
      <p>
        Modul de prelucrare a datelor, inclusiv utilizarea WhatsApp și Google Maps, este
        explicat în <Link href="/politica-de-confidentialitate-si-cookie-uri/">Politica de confidențialitate și tehnologii de stocare</Link>.
      </p>

      <h2>11. Legea aplicabilă și modificări</h2>
      <p>
        Se aplică legea română, fără a limita protecția obligatorie acordată consumatorului.
        Litigiile nesoluționate amiabil se adresează instanțelor competente potrivit legii;
        prezentul document nu impune consumatorului o instanță exclusivă.
      </p>
      <p>
        Termenii pot fi actualizați pentru viitor. Rezervărilor deja confirmate li se aplică
        versiunea și condițiile acceptate la data confirmării, cu excepția modificărilor impuse
        de lege.
      </p>
    </article>
  );
}
