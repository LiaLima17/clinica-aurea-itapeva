import Image from "next/image";
import Link from "next/link";
import { clinic, differentials } from "../../lib/data";
import CtaBand from "../../components/CtaBand";

export const metadata = {
  title: "A Clínica | ÁUREA Odontologia e Estética — Itapeva/SP",
  description:
    "Conheça a ÁUREA Odontologia e Estética em Itapeva/SP: odontologia humanizada, ambiente acolhedor e a Dra. Maria Fernanda Antunes.",
};

export default function AClinica() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">ÁUREA · Itapeva/SP</span>
          <h1>
            A <em>clínica</em>
          </h1>
          <p>
            Um espaço pensado para acolher você, do primeiro contato ao fim do
            tratamento.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-grid">
            <div className="about-frame">
              <Image
                src="/images/recepcao.jpg"
                alt="Recepção da clínica ÁUREA"
                width={1200}
                height={960}
              />
            </div>
            <div className="about-text">
              <span className="numeral">I</span>
              <h2>
                Odontologia <em>humanizada</em>
              </h2>
              <p>{clinic.aboutText}</p>
              <p>{clinic.aboutText2}</p>
            </div>
          </div>

          <div className="section-head" style={{ marginTop: 96 }}>
            <span className="numeral">II</span>
            <h2>
              O jeito <em>ÁUREA</em> de cuidar
            </h2>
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

      <section className="dra-strip" aria-label="Dra. Maria Fernanda Antunes">
        <div className="container dra-inner">
          <Image
            className="dra-photo"
            src="/images/dra.jpg"
            alt="Dra. Maria Fernanda Antunes"
            width={400}
            height={400}
          />
          <div>
            <p className="role">Responsável pela clínica</p>
            <h3>
              Dra. Maria Fernanda <em>Antunes</em>
            </h3>
            <p>
              À frente da ÁUREA, a Dra. Maria Fernanda conduz cada atendimento
              com escuta, calma e atenção aos detalhes. O objetivo é um só: que
              você se sinta à vontade para cuidar do seu sorriso.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Galeria da clínica">
        <div className="container">
          <div className="section-head">
            <span className="numeral">III</span>
            <h2>
              O <em>espaço</em>
            </h2>
            <p>
              Fotos ilustrativas do setor, que serão substituídas pelas fotos
              oficiais da clínica.
            </p>
            <div className="rule" />
          </div>
          <div className="gallery-grid">
            <Image src="/images/clinica.jpg" alt="Interior da clínica" width={800} height={600} />
            <Image src="/images/consultorio.jpg" alt="Consultório" width={800} height={600} />
            <Image src="/images/detalhe.jpg" alt="Detalhe do ambiente" width={800} height={600} />
          </div>
          <div className="center-cta">
            <Link className="btn btn-dark" href="/contato">
              Agendar uma visita
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
