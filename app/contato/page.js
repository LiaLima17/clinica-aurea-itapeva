import { clinic } from "../../lib/data";
import BookingForm from "../../components/BookingForm";

export const metadata = {
  title: "Contato e Agendamento | ÁUREA Odontologia e Estética — Itapeva/SP",
  description:
    "Monte seu agendamento e envie pronto no WhatsApp da ÁUREA em Itapeva/SP. Rua Coronel Crescêncio, 679, Centro. WhatsApp (15) 99630-1303.",
};

export default function Contato() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">ÁUREA · Itapeva/SP</span>
          <h1>
            Agende sua <em>avaliação</em>
          </h1>
          <p>
            Monte o seu pedido e envie pronto no WhatsApp da clínica. Sem
            cadastro, sem custo.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <span className="numeral" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontStyle: "italic", fontSize: 20, color: "var(--gold)" }}>
              I
            </span>
            <h2>
              Fale com a <em>ÁUREA</em>
            </h2>
            <p>
              Você agenda direto com a equipe da clínica pelo WhatsApp. Os
              valores dos tratamentos são informados na avaliação.
            </p>

            <div className="info-row">
              <small>Endereço</small>
              <strong>{clinic.address}</strong>
            </div>
            <div className="info-row">
              <small>WhatsApp</small>
              <strong>
                <a href={clinic.whatsapp} target="_blank" rel="noopener noreferrer">
                  {clinic.phoneDisplay}
                </a>
              </strong>
            </div>
            <div className="info-row">
              <small>Instagram</small>
              <strong>
                <a href={clinic.instagram} target="_blank" rel="noopener noreferrer">
                  {clinic.instagramHandle}
                </a>
              </strong>
            </div>
            <div className="info-row">
              <small>Horário</small>
              <strong>Segunda a sexta, 8h às 18h · Sábado, 8h às 12h</strong>
            </div>
          </div>

          <BookingForm />
        </div>
      </section>
    </>
  );
}
