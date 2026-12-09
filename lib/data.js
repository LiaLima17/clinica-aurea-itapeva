// Conteúdo do site da ÁUREA Odontologia e Estética — Itapeva/SP
// PRÉVIA: fotos são ilustrativas do setor e devem ser trocadas pelas
// fotos oficiais da clínica, mantendo os nomes dos arquivos.
// Valores dos tratamentos são passados na avaliação — não há preços no site.

export const clinic = {
  name: "ÁUREA",
  fullName: "ÁUREA Odontologia e Estética",
  tagline: "Odontologia e Estética",
  city: "Itapeva · São Paulo",
  address: "Rua Coronel Crescêncio, 679, Centro, Itapeva/SP",
  addressShort: "Rua Coronel Crescêncio, 679, Centro",
  phoneDisplay: "(15) 99630-1303",
  phoneDigits: "5515996301303",
  whatsapp: "https://wa.me/5515996301303",
  instagramHandle: "@clinicaaureaitapeva",
  instagram: "https://www.instagram.com/clinicaaureaitapeva/",
  hours: [
    { days: "Segunda a sexta", time: "8h às 18h" },
    { days: "Sábado", time: "8h às 12h" },
  ],
  heroTitle: "Um novo conceito de odontologia para o seu sorriso",
  heroText:
    "Odontologia e estética em um só lugar, com cuidado humanizado, conforto e atenção a cada detalhe do seu sorriso.",
  aboutText:
    "A ÁUREA nasceu em Itapeva com a proposta de unir odontologia e estética em um ambiente pensado para acolher. Cada atendimento começa com uma escuta atenta: entender o que você procura, explicar cada etapa e cuidar do seu sorriso com calma e transparência.",
  aboutText2:
    "Do primeiro contato à avaliação, tudo é feito para você se sentir à vontade. Aqui, o tratamento é planejado para você, no seu tempo, com o cuidado que um sorriso merece.",
};

export function whatsappLink(message) {
  return `https://wa.me/${clinic.phoneDigits}?text=${encodeURIComponent(message)}`;
}

export const treatments = [
  {
    slug: "facetas-em-resina",
    name: "Facetas em resina",
    short: "Transformação do sorriso com naturalidade",
    description:
      "Facetas em resina para corrigir formato, cor e pequenos desalinhamentos dos dentes, com resultado natural e conservador.",
    featured: true,
  },
  {
    slug: "clareamento-dental",
    name: "Clareamento dental",
    short: "Dentes mais brancos com segurança",
    description:
      "Clareamento dental acompanhado pela dentista, para um sorriso mais branco e iluminado, com segurança e conforto.",
    featured: false,
  },
  {
    slug: "reabilitacao-do-sorriso",
    name: "Reabilitação do sorriso",
    short: "Um plano completo para o seu sorriso",
    description:
      "Reabilitação oral planejada para devolver função, estética e confiança, reunindo diferentes tratamentos em um só plano.",
    featured: false,
  },
  {
    slug: "implantes-e-proteses",
    name: "Implantes e próteses",
    short: "Devolva função e estética ao sorriso",
    description:
      "Implantes e próteses para repor dentes ausentes e devolver a função de mastigar e sorrir com segurança.",
    featured: false,
  },
  {
    slug: "ortodontia",
    name: "Ortodontia",
    short: "Alinhamento para todas as idades",
    description:
      "Ortodontia para crianças, adolescentes e adultos, com aparelhos e alinhadores que corrigem o sorriso no seu tempo.",
    featured: false,
  },
  {
    slug: "endodontia-e-cirurgia",
    name: "Endodontia e cirurgia",
    short: "Cuidado especializado quando precisa",
    description:
      "Tratamento de canal e cirurgias odontológicas com técnica, cuidado e atenção ao conforto durante todo o atendimento.",
    featured: false,
  },
  {
    slug: "limpeza-prevencao-restauracoes",
    name: "Limpeza, prevenção e restaurações",
    short: "A base de um sorriso saudável",
    description:
      "Limpeza, prevenção e restaurações para manter a saúde bucal em dia e evitar problemas antes que apareçam.",
    featured: false,
  },
  {
    slug: "odontopediatria",
    name: "Odontopediatria",
    short: "Cuidado gentil para os pequenos",
    description:
      "Atendimento odontológico para crianças, com paciência e carinho para que elas criem uma relação positiva com o dentista.",
    featured: false,
  },
  {
    slug: "harmonizacao-orofacial",
    name: "Harmonização orofacial",
    short: "Estética facial com equilíbrio",
    description:
      "Harmonização orofacial para realçar a beleza natural do rosto com equilíbrio, sempre respeitando as suas características.",
    featured: true,
  },
  {
    slug: "primeira-avaliacao",
    name: "Primeira avaliação",
    short: "O primeiro passo do seu tratamento",
    description:
      "Na primeira avaliação, você conhece a clínica, conta o que procura e recebe um plano de tratamento pensado para você.",
    featured: false,
  },
];

export const bookingSteps = [
  {
    numeral: "I",
    title: "Chama no WhatsApp",
    text: "Você escolhe o tratamento e chama a clínica direto no WhatsApp, sem cadastro e sem complicação.",
  },
  {
    numeral: "II",
    title: "Faz a avaliação",
    text: "Na avaliação, a equipe entende o que você procura e monta um plano de tratamento para você.",
  },
  {
    numeral: "III",
    title: "Começa a transformar",
    text: "Com o plano definido, você começa o tratamento no seu tempo, com acompanhamento em cada etapa.",
  },
];

export const differentials = [
  {
    numeral: "I",
    title: "Cuidado humanizado",
    text: "Atendimento com escuta, calma e atenção a cada pessoa que entra na clínica.",
  },
  {
    numeral: "II",
    title: "Odonto e estética juntas",
    text: "Odontologia e estética facial em um só lugar, com um plano pensado para você.",
  },
  {
    numeral: "III",
    title: "Ambiente acolhedor",
    text: "Um espaço pensado para o seu conforto, do primeiro contato ao fim do tratamento.",
  },
  {
    numeral: "IV",
    title: "Agendamento direto",
    text: "Você agenda pelo WhatsApp, sem cadastro, e fala direto com a equipe da clínica.",
  },
];
