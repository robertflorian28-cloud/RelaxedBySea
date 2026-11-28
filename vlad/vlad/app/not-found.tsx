import Link from "next/link";

export default function NotFound() {
  return <section className="legal-page"><h1>Pagina nu a fost găsită</h1><p>Adresa căutată nu există sau a fost mutată.</p><Link className="button button-accent" href="/">Înapoi la pagina principală</Link></section>;
}
