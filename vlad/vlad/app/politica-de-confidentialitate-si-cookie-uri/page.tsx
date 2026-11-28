import { contact } from "@/data/site";
import { createPageMetadata } from "@/data/seo";

export const metadata = createPageMetadata({
  title: "Politica de confidențialitate și tehnologii de stocare",
  description: "Aflați ce date prelucrează Relax by the Sea, în ce scop, cât timp sunt păstrate și cum puteți controla conținutul extern.",
  path: "/politica-de-confidentialitate-si-cookie-uri/",
  index: false,
});

export default function PrivacyPage() {
  return (
    <article className="legal-page">
      <h1>Politica de confidențialitate și tehnologii de stocare</h1>
      <p><strong>Ultima actualizare:</strong> 13 septembrie 2026</p>

      <h2>1. Operatorul datelor</h2>
      <p>
        Operatorul datelor este {contact.company}, {contact.registry}, {contact.cui}, care
        administrează Relax by the Sea. Serviciile de cazare sunt oferite la {contact.address}.
      </p>
      <p>
        Pentru întrebări sau exercitarea drepturilor: <a href={`mailto:${contact.email}`}>{contact.email}</a>,
        {" "}<a href={`tel:+${contact.phone}`}>{contact.phoneDisplay}</a>.
      </p>

      <h2>2. Ce date putem prelucra</h2>
      <ul>
        <li>date de contact și identificare comunicate de dvs., precum numele, telefonul și emailul;</li>
        <li>detaliile cererii sau rezervării: perioada, numărul de oaspeți, tipul de cazare și mesajele schimbate;</li>
        <li>date necesare facturării și obligațiilor legale, atunci când sunt aplicabile;</li>
        <li>date tehnice de securitate din jurnalele serverului, precum adresa IP, data accesului, pagina solicitată și tipul dispozitivului;</li>
        <li>alegerea privind încărcarea conținutului extern, salvată local în browser;</li>
        <li>numele public și fragmente scurte din recenziile publicate pe platformele indicate pe site.</li>
      </ul>
      <p>
        Site-ul nu are conturi de utilizator și nu transmite formularul de disponibilitate
        către un server propriu. La apăsarea butonului se deschide WhatsApp, iar mesajul se
        trimite numai dacă decideți să îl expediați din aplicația respectivă.
      </p>

      <h2>3. Scopuri și temeiuri juridice</h2>
      <ul>
        <li><strong>Cereri și rezervări:</strong> demersuri la solicitarea dvs. înaintea încheierii contractului și executarea contractului.</li>
        <li><strong>Facturare și evidențe obligatorii:</strong> îndeplinirea obligațiilor legale.</li>
        <li><strong>Securitatea site-ului și soluționarea solicitărilor:</strong> interesul legitim de a proteja serviciul și drepturile operatorului și ale clienților.</li>
        <li><strong>Fragmente de recenzii publice:</strong> interesul legitim de a prezenta experiențe relevante, cu indicarea sursei; vă puteți opune acestei utilizări.</li>
        <li><strong>Încărcarea hărții Google:</strong> consimțământul dvs., care poate fi refuzat sau retras fără a afecta rezervarea.</li>
      </ul>
      <p>Nu folosim datele colectate prin site pentru marketing direct și nu efectuăm profilare sau decizii automate cu efect juridic.</p>

      <h2>4. Destinatari și servicii externe</h2>
      <p>
        Datele pot fi accesate, strict cât este necesar, de furnizorul de găzduire, furnizori
        IT, contabilitate sau consultanță și de autorități atunci când legea o cere. Nu vindem date personale.
      </p>
      <p>
        WhatsApp/Meta primește date numai când deschideți și utilizați serviciul său. Google
        Maps este blocat implicit și se încarcă numai după acord. Acești furnizori independenți
        pot prelucra date în afara Spațiului Economic European pe baza mecanismelor proprii de
        transfer. Consultați politicile <a href="https://www.whatsapp.com/legal/privacy-policy-eea" target="_blank" rel="noopener noreferrer">WhatsApp</a> și
        {" "}<a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google</a> înainte de a folosi serviciile.
      </p>

      <h2>5. Durata păstrării</h2>
      <ul>
        <li>cererile fără rezervare: cel mult 12 luni de la ultima conversație, dacă nu este necesară o păstrare mai lungă pentru un litigiu;</li>
        <li>rezervările și documentele financiar-contabile: pe duratele prevăzute de legislația aplicabilă;</li>
        <li>jurnalele tehnice: conform duratei de securitate a furnizorului de găzduire, limitată la ceea ce este necesar;</li>
        <li>preferința de stocare: 180 de zile în browser, după care este solicitată din nou;</li>
        <li>fragmentele din recenzii: până la retragerea de la sursă, admiterea unei opoziții sau încetarea scopului de prezentare.</li>
      </ul>

      <h2>6. Drepturile dvs.</h2>
      <p>
        În condițiile Regulamentului (UE) 2016/679, puteți solicita accesul, rectificarea,
        ștergerea, restricționarea și portabilitatea datelor și vă puteți opune prelucrării
        bazate pe interes legitim. Puteți retrage oricând consimțământul, fără a afecta
        prelucrarea efectuată anterior retragerii.
      </p>
      <p>
        Trimiteți cererea la {contact.email}. De asemenea, aveți dreptul să depuneți o
        plângere la <a href="https://www.dataprotection.ro/" target="_blank" rel="noopener noreferrer">Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal</a>.
      </p>

      <h2>7. Date necesare și date despre minori</h2>
      <p>
        Furnizarea datelor este voluntară înaintea unei cereri. Datele marcate ori comunicate
        ca necesare devin indispensabile pentru a răspunde și a confirma rezervarea; fără ele
        este posibil să nu putem presta serviciul. Site-ul nu este destinat colectării directe
        de date de la minori; detaliile despre copiii cazați sunt comunicate de adultul responsabil.
      </p>

      <h2>8. Securitate</h2>
      <p>
        Aplicăm măsuri tehnice și organizatorice proporționale cu riscurile, inclusiv acces
        limitat, actualizarea software-ului și transmiterea criptată prin HTTPS. Nicio metodă
        de transmitere sau stocare nu poate garanta securitate absolută.
      </p>

      <h2>9. Tehnologii de stocare și consimțământ</h2>
      <p>
        Site-ul nu folosește instrumente de analiză comportamentală sau publicitate. Folosim
        localStorage, o tehnologie similară cookie-urilor, pentru a reține alegerea dvs.:
      </p>
      <div className="legal-table-wrapper">
        <table className="legal-table">
          <thead><tr><th>Denumire</th><th>Furnizor</th><th>Scop</th><th>Durată</th></tr></thead>
          <tbody>
            <tr><td>relax-storage-consent-v2</td><td>Relax by the Sea</td><td>Reține opțiunea „doar necesare” sau acordul pentru conținut extern</td><td>180 de zile</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Această stocare este necesară pentru a respecta alegerea dvs. Google Maps poate folosi
        propriile cookie-uri sau tehnologii numai după selectarea opțiunii de acceptare. Puteți
        refuza fără a pierde funcțiile de rezervare; adresa și linkul direct către Google Maps
        rămân disponibile.
      </p>
      <p>
        Vă puteți schimba oricând alegerea din butonul „Preferințe de confidențialitate” din
        subsol. Puteți și șterge stocarea site-ului din setările browserului.
      </p>

      <h2>10. Actualizarea politicii</h2>
      <p>
        Politica poate fi actualizată când se schimbă serviciile sau obligațiile legale.
        Data versiunii curente este afișată la începutul paginii. Dacă o schimbare necesită
        un nou consimțământ, acesta va fi solicitat din nou.
      </p>
    </article>
  );
}
