# Relax by the Sea

Site de prezentare pentru o vilă și un camping din Costinești, construit cu **Next.js, React, TypeScript și CSS**. Vizitatorii pot compara opțiunile de cazare, consulta fotografiile și tarifele și trimite o cerere de disponibilitate prin WhatsApp.

## Ce poate face un vizitator

- Explorează paginile dedicate vilei, campingului și fiecărei camere, cu fotografii, capacitate și facilități.
- Consultă tarifele și deschide galeria foto în format mărit.
- Alege perioada și numărul de oaspeți. Formularul pregătește un mesaj pe care vizitatorul îl trimite din WhatsApp. Proprietatea confirmă disponibilitatea direct cu vizitatorul.
- Găsește datele de contact și poate activa harta Google Maps prin setările de consimțământ.

## Implementare

- **Rutare și generare statică** — Next.js App Router folosește o rută dinamică, `app/cazare/[slug]/page.tsx`, cu `generateStaticParams()` pentru a pre-genera paginile camerelor din datele centralizate.
- **Componente reutilizabile** — formularul de disponibilitate apare pe pagina principală, pe pagina campingului și în paginile camerelor. Aceeași componentă de galerie afișează fotografiile fiecărei camere.
- **SEO local** — metadate pe pagină, URL-uri canonice, Open Graph, sitemap și `robots.txt`. Datele structurate JSON-LD descriu proprietatea, camerele și traseul de navigare.
- **Interfață responsive** — CSS pentru desktop și mobil, imagini prin `next/image`, text alternativ pentru fotografiile de conținut și link pentru acces direct la conținutul principal.

## Structura proiectului

| Director | Conținut |
| --- | --- |
| `app/` | Pagini, layout global, stiluri globale și rute pentru metadate |
| `components/` | Componente pentru navigare, formular, galerii și consimțământ |
| `data/` | Date despre proprietate, camere și tarife, plus configurare SEO |
| `public/images/` | Fotografii și alte resurse vizuale |

## Rulare locală

Din rădăcina proiectului complet, unde se află `package.json` și `pnpm-lock.yaml`, rulează:

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Deschide [site-ul local](http://127.0.0.1:3000). Pentru a genera buildul de producție, rulează `pnpm build`.
