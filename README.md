# ÁUREA Odontologia e Estética — Itapeva/SP

Prévia do site da clínica, em Next.js 14 com JavaScript.

## Rodar localmente

```bash
npm install
npm run dev
```

Abrir http://localhost:3000

## Build de produção

```bash
npm run build
npm start
```

## Estrutura

```
app/
  layout.js          # layout global, fontes, SEO
  page.js            # Início (/)
  tratamentos/
    page.js          # /tratamentos — 10 tratamentos
  a-clinica/
    page.js          # /a-clinica — a clínica e a Dra.
  contato/
    page.js          # /contato — agendamento via WhatsApp
  globals.css        # identidade visual (porcelana, espresso, dourado)
components/
  Header.js          # menu + botão Agendar
  Footer.js          # rodapé preto com moldura dourada
  WhatsAppFloat.js   # botão flutuante de WhatsApp
  BookingSteps.js    # agendamento em 3 passos
  BookingForm.js     # formulário que monta a mensagem do WhatsApp
  CtaBand.js         # faixa final de agendamento
lib/
  data.js            # todos os textos, tratamentos e contatos
public/images/       # fotos ilustrativas — ver README.md da pasta
```

## Contatos no site

- WhatsApp: (15) 99630-1303 — https://wa.me/5515996301303
- Instagram: @clinicaaureaitapeva — https://www.instagram.com/clinicaaureaitapeva/
- Endereço: Rua Coronel Crescêncio, 679, Centro, Itapeva/SP

## Avisos da prévia

- As fotos são ilustrativas do setor e devem ser trocadas pelas fotos
  oficiais da clínica (ver `public/images/README.md`).
- Não há preços no site: os valores são informados na avaliação.
- Não há avaliações, depoimentos ou números de registro no site.
