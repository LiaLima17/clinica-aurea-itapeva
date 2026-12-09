import { bookingSteps } from "../lib/data";

export default function BookingSteps() {
  return (
    <section className="section" aria-label="Como funciona o agendamento">
      <div className="container">
        <div className="section-head">
          <span className="numeral">III</span>
          <h2>
            Agendamento em <em>3 passos</em>
          </h2>
          <p>Simples, direto e sem cadastro. Você fala com a clínica pelo WhatsApp.</p>
          <div className="rule" />
        </div>
        <div className="steps-grid">
          {bookingSteps.map((step) => (
            <article className="step-card" key={step.numeral}>
              <div className="step-num" aria-hidden="true">
                {step.numeral}
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
