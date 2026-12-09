"use client";

import { useState } from "react";
import { clinic, treatments, whatsappLink } from "../lib/data";

export default function BookingForm() {
  const [name, setName] = useState("");
  const [selected, setSelected] = useState([]);
  const [message, setMessage] = useState("");

  function toggleTreatment(slug) {
    setSelected((current) =>
      current.includes(slug)
        ? current.filter((s) => s !== slug)
        : [...current, slug]
    );
  }

  const chosen = treatments.filter((t) => selected.includes(t.slug));

  function handleSubmit(event) {
    event.preventDefault();
    const lines = ["Olá! Quero agendar uma avaliação na ÁUREA."];
    if (name.trim()) lines.push(`Nome: ${name.trim()}`);
    if (chosen.length > 0) {
      lines.push(`Tratamento(s): ${chosen.map((t) => t.name).join(", ")}`);
    }
    if (message.trim()) lines.push(`Mensagem: ${message.trim()}`);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h3>Monte seu agendamento</h3>
      <p>
        Escolha o tratamento, escreva seu nome e envie tudo pronto no WhatsApp
        da clínica.
      </p>

      <div className="field">
        <label htmlFor="booking-name">Seu nome</label>
        <input
          id="booking-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Como podemos te chamar?"
          autoComplete="name"
        />
      </div>

      <div className="field">
        <label id="treatment-label">Tratamento de interesse</label>
        <div className="chips" role="group" aria-labelledby="treatment-label">
          {treatments.map((treatment) => (
            <button
              key={treatment.slug}
              type="button"
              className={`chip${selected.includes(treatment.slug) ? " selected" : ""}`}
              aria-pressed={selected.includes(treatment.slug)}
              onClick={() => toggleTreatment(treatment.slug)}
            >
              {treatment.name}
            </button>
          ))}
        </div>
      </div>

      <div className="field">
        <label htmlFor="booking-message">Mensagem (opcional)</label>
        <textarea
          id="booking-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Conte um pouco do que você procura..."
        />
      </div>

      <button className="btn btn-gold" type="submit" style={{ width: "100%" }}>
        Enviar pelo WhatsApp
      </button>
      <p className="form-note">
        A mensagem abre pronta no WhatsApp {clinic.phoneDisplay}. Os valores
        são informados na avaliação.
      </p>
    </form>
  );
}
