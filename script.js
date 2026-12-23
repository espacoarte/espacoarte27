// ======================================
// CONFIGURAÇÕES DO ESPAÇO ARTE
// ======================================

// Digite somente o número, com DDD e código do Brasil.
// Não precisa colocar link do WhatsApp.
const WHATSAPP = "5514998115546";

const INSTAGRAM = "https://www.instagram.com/espacoartemb?utm_source=ig_web_button_share_sheet&lqvp=ZDNlZDc0MzIxNw==";


// ======================================
// FUNÇÃO PARA ABRIR O WHATSAPP
// ======================================

function abrirWhatsApp(mensagem) {
  const numero = WHATSAPP.replace(/\D/g, "");

  const texto = mensagem ||
    "Olá! Gostaria de receber informações sobre as aulas do Espaço Arte.";

  const link = `https://wa.me/${14998115546}?text=${encodeURIComponent(texto)}`;

  window.open(link, "_blank", "noopener,noreferrer");
}


// ======================================
// BOTÕES DE WHATSAPP
// ======================================

document.querySelectorAll("[data-whatsapp]").forEach((botao) => {
  botao.addEventListener("click", () => {
    const mensagem = botao.dataset.mensagem;
    abrirWhatsApp(mensagem);
  });
});


// ======================================
// MENU PARA CELULAR
// ======================================

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

  menuToggle.addEventListener("click", () => {
    const aberto = mainNav.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(aberto)
    );
  });

  // Fecha o menu quando uma opção é selecionada.
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Fecha o menu ao clicar fora dele.
  document.addEventListener("click", (event) => {
    const clicouNoMenu = mainNav.contains(event.target);
    const clicouNoBotao = menuToggle.contains(event.target);

    if (!clicouNoMenu && !clicouNoBotao) {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}


// ======================================
// FORMULÁRIO DE CONTATO
// ======================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = document.getElementById("name").value.trim();
    const modalidade = document.getElementById("interest").value;
    const mensagem = document.getElementById("message").value.trim();

    if (!nome || !modalidade) {
      alert("Por favor, preencha seu nome e escolha uma modalidade.");
      return;
    }

    const texto =
      `Olá! Meu nome é ${nome}.\n\n` +
      `Tenho interesse em: ${modalidade}.\n\n` +
      `${mensagem || "Gostaria de receber mais informações sobre as aulas."}`;

    abrirWhatsApp(texto);
  });
}


// ======================================
// INSTAGRAM
// ======================================

const instagramLink = document.getElementById("instagramLink");

if (instagramLink) {
  instagramLink.href = INSTAGRAM;
}


// ======================================
// ANO AUTOMÁTICO NO RODAPÉ
// ======================================

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}