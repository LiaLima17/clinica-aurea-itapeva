import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppFloat from "../components/WhatsAppFloat";

export const metadata = {
  title: "ÁUREA Odontologia e Estética | Itapeva/SP",
  description:
    "ÁUREA Odontologia e Estética em Itapeva/SP. Facetas em resina, clareamento, implantes, ortodontia, harmonização orofacial e mais. Agende pelo WhatsApp.",
  keywords: [
    "dentista Itapeva",
    "odontologia Itapeva",
    "estética Itapeva",
    "clareamento dental Itapeva",
    "facetas em resina Itapeva",
    "harmonização orofacial Itapeva",
    "ÁUREA Itapeva",
  ],
  openGraph: {
    title: "ÁUREA Odontologia e Estética | Itapeva/SP",
    description:
      "Um novo conceito de odontologia para o seu sorriso. Agende pelo WhatsApp.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
