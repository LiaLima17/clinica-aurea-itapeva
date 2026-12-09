import Link from "next/link";
import { clinic } from "../lib/data";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-frame">
          <div className="footer-grid">
            <div className="footer-brand">
              <span className="brand-name">
                ÁURE<em>A</em>
              </span>
              <p>
                Odontologia e estética em Itapeva/SP, com cuidado humanizado e
                atenção a cada detalhe do seu sorriso.
              </p>
            </div>

            <div className="footer-col">
              <h4>Navegação</h4>
              <Link href="/">Início</Link>
              <Link href="/tratamentos">Tratamentos</Link>
              <Link href="/a-clinica">A Clínica</Link>
              <Link href="/contato">Contato</Link>
            </div>

            <div className="footer-col">
              <h4>Contato</h4>
              <p>{clinic.address}</p>
              <a href={clinic.whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp {clinic.phoneDisplay}
              </a>
              <a href={clinic.instagram} target="_blank" rel="noopener noreferrer">
                Instagram {clinic.instagramHandle}
              </a>
              <p>
                Segunda a sexta, 8h às 18h
                <br />
                Sábado, 8h às 12h
              </p>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="preview-tag">Prévia do site — em atualização</p>
            <p>
              As fotos deste site são ilustrativas do setor e serão substituídas
              pelas fotos oficiais da clínica.
            </p>
            <p>
              Os valores dos tratamentos são informados na avaliação, diretamente
              com a clínica.
            </p>
            <p>© {new Date().getFullYear()} {clinic.fullName} — Itapeva/SP</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
