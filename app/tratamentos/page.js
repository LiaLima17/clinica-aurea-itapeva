import Image from "next/image";
import Link from "next/link";
import { clinic, treatments } from "../../lib/data";
import BookingSteps from "../../components/BookingSteps";
import CtaBand from "../../components/CtaBand";

export const metadata = {
  title: "Tratamentos | ÁUREA Odontologia e Estética — Itapeva/SP",
  description:
    "Conheça os 10 tratamentos da ÁUREA em Itapeva/SP: facetas em resina, clareamento, implantes, ortodontia, harmonização orofacial e mais. Agende pelo WhatsApp.",
};

const images = [
  "/images/sorriso.jpg",
  "/images/estetica.jpg",
  "/images/consultorio.jpg",
  "/images/clinica.jpg",
  "/images/recepcao.jpg",
  "/images/detalhe.jpg",
];

const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

export default function Tratamentos() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">ÁUREA · Itapeva/SP</span>
          <h1>
            Nossos <em>tratamentos</em>
          </h1>
          <p>
            Dez tratamentos de odontologia e estética, com um plano pensado para
            você. Os valores são informados na avaliação.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="treatment-grid">
            {treatments.map((treatment, index) => (
              <article className="treatment-card" key={treatment.slug}>
                <div className="thumb">
                  <Image
                    src={images[index % images.length]}
                    alt={treatment.name}
                    width={800}
                    height={520}
                  />
                </div>
                <div className="treatment-body">
                  <span className="numeral">{numerals[index]}</span>
                  <h3>{treatment.name}</h3>
                  <span className="short">{treatment.short}</span>
                  <p>{treatment.description}</p>
                  <a
                    className="treatment-link"
                    href={clinic.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Agendar pelo WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
          <div className="center-cta">
            <p style={{ color: "var(--muted)", marginBottom: 20 }}>
              Não sabe por onde começar? A primeira avaliação é o primeiro passo.
            </p>
            <Link className="btn btn-dark" href="/contato">
              Montar meu agendamento
            </Link>
          </div>
        </div>
      </section>

      <BookingSteps />
      <CtaBand />
    </>
  );
}
