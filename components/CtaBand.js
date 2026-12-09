import { clinic } from "../lib/data";

export default function CtaBand() {
  return (
    <section className="cta-band" aria-label="Agende sua avaliação">
      <div className="container">
        <span className="eyebrow">ÁUREA · Itapeva/SP</span>
        <h2>
          Seu sorriso merece <em>esse cuidado</em>
        </h2>
        <p>
          Chame a clínica no WhatsApp e agende a sua avaliação. Os valores são
          informados na avaliação, diretamente com a equipe.
        </p>
        <a
          className="btn btn-gold"
          href={clinic.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          Agendar pelo WhatsApp
        </a>
      </div>
    </section>
  );
}
