import Image from "next/image";
import Link from "next/link";
import { clinic, treatments, differentials } from "../lib/data";
import BookingSteps from "../components/BookingSteps";
import CtaBand from "../components/CtaBand";

const featured = treatments.filter((t) => t.featured);
const treatmentImages = {
  "facetas-em-resina": "/images/sorriso.jpg",
  "harmonizacao-orofacial": "/images/estetica.jpg",
};

export default function Home() {
  return (
    <>
      <section className="hero reveal">
        <div className="container">
          <span className="eyebrow">ÁUREA · Odontologia e Estética · {clinic.city}</span>
          <h1>
            Um novo conceito de odontologia para o <em>seu sorriso</em>
          </h1>
          <p>{clinic.heroText}</p>
          <div className="hero-actions">
            <a
              className="btn btn-dark"
              href={clinic.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              Agendar pelo WhatsApp
            </a>
            <Link className="btn btn-outline" href="/tratamentos">
              Ver tratamentos
            </Link>
          </div>
          <div className="hero-frame">
            <Image
              src="/images/hero.jpg"
              alt="Consultório da ÁUREA — ambiente claro e acolhedor"
              width={1600}
              height={1000}
              priority
            />
            <div className="hero-seal" aria-hidden="true">
              <span>Á</span>
              <small>Áurea · Itapeva</small>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Por que a ÁUREA">
        <div className="container">
          <div className="section-head">
            <span className="numeral">I</span>
            <h2>
              Por que a <em>ÁUREA</em>
            </h2>
            <p>Um cuidado que vai além do tratamento: é a experiência de ser bem atendida.</p>
            <div className="rule" />
          </div>
          <div className="diff-grid">
            {differentials.map((item) => (
              <article className="diff-card" key={item.numeral}>
                <span className="numeral">{item.numeral}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section treatments-section" aria-label="Tratamentos em destaque">
        <div className="container">
          <div className="section-head">
            <span className="numeral">II</span>
            <h2>
              Tratamentos em <em>destaque</em>
            </h2>
            <p>
              Odontologia e estética em um só lugar. Conheça os tratamentos da
              clínica e agende a sua avaliação.
            </p>
            <div className="rule" />
          </div>
          <div className="treatment-grid">
            {featured.map((treatment, index) => (
              <article className="treatment-card" key={treatment.slug}>
                <div className="thumb">
                  <Image
                    src={treatmentImages[treatment.slug]}
                    alt={treatment.name}
                    width={800}
                    height={520}
                  />
                </div>
                <div className="treatment-body">
                  <span className="numeral">{["I", "II"][index]}</span>
                  <h3>{treatment.name}</h3>
                  <span className="short">{treatment.short}</span>
                  <p>{treatment.description}</p>
                  <a
                    className="treatment-link"
                    href={clinic.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Agendar este tratamento
                  </a>
                </div>
              </article>
            ))}
          </div>
          <div className="center-cta">
            <Link className="btn btn-outline" href="/tratamentos">
              Ver todos os tratamentos
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-label="A clínica">
        <div className="container">
          <div className="about-grid">
            <div className="about-frame">
              <Image
                src="/images/clinica.jpg"
                alt="Interior da clínica ÁUREA"
                width={1200}
                height={960}
              />
            </div>
            <div className="about-text">
              <span className="numeral">III</span>
              <h2>
                Uma clínica pensada <em>para você</em>
              </h2>
              <p>{clinic.aboutText}</p>
              <p>{clinic.aboutText2}</p>
              <Link className="btn btn-dark" href="/a-clinica">
                Conhecer a clínica
              </Link>
            </div>
          </div>
        </div>
      </section>

      <BookingSteps />
      <CtaBand />
    </>
  );
}
