(() => {
  const STORAGE_KEY = "brownsphere_lang";
  const DEFAULT_LANG = "pt";

  const translations = {
    pt: {
      page_title: "Brownsphere, Lda. — Operador TVDE em Lisboa e Grande Lisboa",
      nav_services: "Serviços",
      nav_about: "Empresa",
      nav_contact: "Contacto",
      nav_legal: "Menções Legais",
      hero_eyebrow: "Operador TVDE · Licença IMT 87258/2021",
      hero_title: "Mobilidade urbana pontual e discreta em Lisboa.",
      hero_subtitle: "Serviço de transporte individual e remunerado de passageiros em veículos descaracterizados a partir de plataforma eletrónica.",
      hero_cta_quote: "Pedir contacto",
      hero_cta_whatsapp: "Falar no WhatsApp",
      services_heading: "Serviços",
      services_lead: "Operação focada em regularidade, conforto e acompanhamento direto.",
      service_1_title: "Transfers e Aeroporto",
      service_1_desc: "Ligações diretas para o Aeroporto Humberto Delgado, hotéis, estações e reuniões na Área Metropolitana de Lisboa.",
      service_2_title: "Mobilidade Corporativa",
      service_2_desc: "Deslocações executivas, eventos e apoio recorrente a empresas com faturação clara.",
      service_3_title: "Reservas à Medida",
      service_3_desc: "Coordenação prévia de itinerários e paragens conforme a necessidade de cada passageiro.",
      about_heading: "Brownsphere, Lda.",
      about_lead: "Entidade licenciada para atividade TVDE com sede na Amadora e atuação na Grande Lisboa.",
      about_card_1_title: "Identificação Legal",
      about_card_1_desc: "NIPC 516578731 · Rua Afonso de Ornelas, n.º 6, R/C, 2700-430 Amadora.",
      about_card_2_title: "Licenciamento",
      about_card_2_desc: "Licença IMT n.º 87258/2021 em conformidade com o regime jurídico TVDE.",
      about_card_3_title: "Atendimento Direto",
      about_card_3_desc: "Canal de contacto rápido por formulário ou WhatsApp para pedidos e esclarecimentos.",
      contact_heading: "Contacto",
      contact_lead: "Envie o seu pedido através do formulário ou fale diretamente connosco.",
      contact_info_title: "Canais de Atendimento",
      contact_address_label: "Sede:",
      contact_whatsapp_btn: "Abrir WhatsApp",
      form_name_label: "Nome",
      form_email_label: "Email",
      form_phone_label: "Telefone (opcional)",
      form_message_label: "Mensagem",
      form_consent_label: "Li e aceito a política de privacidade e o tratamento dos dados para resposta ao contacto.",
      form_submit_btn: "Enviar mensagem",
      form_sent_local: "Pré-visualização local: o envio real de formulários fica ativo após publicação no Netlify.",
      footer_legal_link: "Menções legais e privacidade",
      footer_complaints_link: "Livro de Reclamações Electrónico",
      footer_copyright: "Copyright 2026-2027 © Brownsphere, Lda. Todos os direitos reservados. Created by RSD.",
      legal_page_title: "Menções Legais e Privacidade — Brownsphere, Lda.",
      legal_heading: "Menções Legais e Privacidade",
      legal_id_heading: "Identificação da Entidade",
      legal_corp_name: "Denominação social:",
      legal_nipc: "NIPC:",
      legal_address: "Sede:",
      legal_address_val: "Rua Afonso de Ornelas, n.º 6, R/C, 2700-430 Amadora, Portugal",
      legal_imt: "Licença IMT:",
      legal_imt_val: "87258/2021 (Operador TVDE)",
      legal_domain: "Domínio:",
      legal_privacy_heading: "Proteção de Dados (RGPD)",
      legal_privacy_text: "Os dados submetidos através do formulário de contacto são utilizados exclusivamente para responder a pedidos de informação ou coordenação de serviços. Não são vendidos a terceiros.",
      legal_disputes_heading: "Resolução de Litígios e Reclamações",
      legal_disputes_before: "Acesso ao ",
      legal_disputes_link: "Livro de Reclamações Electrónico",
      legal_disputes_after: " nos termos da legislação portuguesa em vigor.",
      legal_back_btn: "Voltar ao início"
    },
    en: {
      page_title: "Brownsphere, Lda. — TVDE Operator in Lisbon & Greater Lisbon",
      nav_services: "Services",
      nav_about: "Company",
      nav_contact: "Contact",
      nav_legal: "Legal Notice",
      hero_eyebrow: "TVDE Operator · IMT License 87258/2021",
      hero_title: "Punctual, discreet urban mobility in Lisbon.",
      hero_subtitle: "Passenger transport service in unmarked vehicles operated through electronic platforms.",
      hero_cta_quote: "Request contact",
      hero_cta_whatsapp: "Chat on WhatsApp",
      services_heading: "Services",
      services_lead: "Operations focused on reliability, comfort, and direct coordination.",
      service_1_title: "Transfers & Airport",
      service_1_desc: "Direct transfers to Humberto Delgado Airport, hotels, stations, and meetings across Greater Lisbon.",
      service_2_title: "Corporate Mobility",
      service_2_desc: "Executive travel, events, and recurring company support with transparent invoicing.",
      service_3_title: "Tailored Bookings",
      service_3_desc: "Advance route and stop coordination adapted to each passenger's schedule.",
      about_heading: "Brownsphere, Lda.",
      about_lead: "Licensed TVDE operator based in Amadora serving Greater Lisbon.",
      about_card_1_title: "Legal Identification",
      about_card_1_desc: "Tax ID (NIPC) 516578731 · Rua Afonso de Ornelas, n.º 6, R/C, 2700-430 Amadora.",
      about_card_2_title: "Licensing",
      about_card_2_desc: "IMT License No. 87258/2021 in compliance with Portuguese TVDE regulations.",
      about_card_3_title: "Direct Support",
      about_card_3_desc: "Fast contact channel via form or WhatsApp for inquiries and scheduling.",
      contact_heading: "Contact",
      contact_lead: "Send your request using the form or reach out directly.",
      contact_info_title: "Support Channels",
      contact_address_label: "Registered office:",
      contact_whatsapp_btn: "Open WhatsApp",
      form_name_label: "Name",
      form_email_label: "Email",
      form_phone_label: "Phone (optional)",
      form_message_label: "Message",
      form_consent_label: "I have read and accept the privacy policy and processing of my data to respond to this inquiry.",
      form_submit_btn: "Send message",
      form_sent_local: "Local preview: live form submissions become active after deploying to Netlify.",
      footer_legal_link: "Legal notice & privacy",
      footer_complaints_link: "Electronic Complaints Book",
      footer_copyright: "Copyright 2026-2027 © Brownsphere, Lda. All rights reserved. Created by RSD.",
      legal_page_title: "Legal Notice & Privacy — Brownsphere, Lda.",
      legal_heading: "Legal Notice & Privacy",
      legal_id_heading: "Entity Identification",
      legal_corp_name: "Company name:",
      legal_nipc: "Tax ID (NIPC):",
      legal_address: "Registered office:",
      legal_address_val: "Rua Afonso de Ornelas, n.º 6, R/C, 2700-430 Amadora, Portugal",
      legal_imt: "IMT License:",
      legal_imt_val: "87258/2021 (TVDE Operator)",
      legal_domain: "Domain:",
      legal_privacy_heading: "Data Protection (GDPR)",
      legal_privacy_text: "Data submitted through the contact form is used solely to respond to inquiries or coordinate services. It is not sold to third parties.",
      legal_disputes_heading: "Dispute Resolution & Complaints",
      legal_disputes_before: "Access to the ",
      legal_disputes_link: "Electronic Complaints Book",
      legal_disputes_after: " under applicable Portuguese law.",
      legal_back_btn: "Back to home"
    }
  };

  function getCurrentLang() {
    return document.documentElement.lang === "en" ? "en" : "pt";
  }

  function applyLanguage(lang) {
    const activeLang = translations[lang] ? lang : DEFAULT_LANG;
    document.documentElement.lang = activeLang;

    const dict = translations[activeLang];
    const isLegalPage = Boolean(document.getElementById("legalHeading"));
    const titleKey = isLegalPage ? "legal_page_title" : "page_title";
    if (dict[titleKey]) {
      document.title = dict[titleKey];
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    const toggleBtn = document.getElementById("langToggleBtn");
    if (toggleBtn) {
      const nextLang = activeLang === "pt" ? "en" : "pt";
      toggleBtn.dataset.nextLang = nextLang;
      toggleBtn.textContent = nextLang.toUpperCase();
      toggleBtn.setAttribute(
        "aria-label",
        activeLang === "pt" ? "Switch language to English" : "Mudar idioma para Português"
      );
    }

    try {
      localStorage.setItem(STORAGE_KEY, activeLang);
    } catch (_) {
      // Ignora restrições de armazenamento em navegação privada
    }
  }

  function initLanguageToggle() {
    let savedLang = DEFAULT_LANG;
    try {
      savedLang = localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
    } catch (_) {
      savedLang = DEFAULT_LANG;
    }
    applyLanguage(savedLang);

    const toggleBtn = document.getElementById("langToggleBtn");
    if (toggleBtn && !toggleBtn.dataset.i18nBound) {
      toggleBtn.dataset.i18nBound = "true";
      toggleBtn.addEventListener("click", () => {
        const nextLang = getCurrentLang() === "pt" ? "en" : "pt";
        applyLanguage(nextLang);
      });
    }

    window.addEventListener("pageshow", () => {
      try {
        const latest = localStorage.getItem(STORAGE_KEY) || getCurrentLang();
        applyLanguage(latest);
      } catch (_) {
        applyLanguage(getCurrentLang());
      }
    });
  }

  function initMobileNav() {
    const navToggle = document.getElementById("navToggleBtn");
    const navMenu = document.getElementById("navMenu");
    if (!navToggle || !navMenu) return;

    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initFormPreviewNotice() {
    const contactForm = document.querySelector('form[name="contact-inquiry"]');
    const statusEl = document.getElementById("formStatusMessage");
    if (!contactForm || !statusEl) return;

    const isLocalHost =
      window.location.hostname === "127.0.0.1" ||
      window.location.hostname === "localhost" ||
      window.location.protocol === "file:";

    if (isLocalHost) {
      contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const lang = getCurrentLang();
        statusEl.textContent = translations[lang].form_sent_local;
      });
    }
  }

  function initYear() {
    // Mantido vazio para não sobrescrever o intervalo 2026-2027 do rodapé
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLanguageToggle();
    initMobileNav();
    initFormPreviewNotice();
    initYear();
  });
})();