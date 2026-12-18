document.addEventListener('DOMContentLoaded', () => {
  // 1. Menu Mobile
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.getElementById('mainNav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  // 2. Alternância entre Views do Protótipo (Home vs Método GRO)
  const protoBtns = document.querySelectorAll('.proto-btn');
  const navTriggers = document.querySelectorAll('[data-nav]');
  const views = {
    home: document.getElementById('view-home'),
    gro: document.getElementById('view-gro')
  };

  function switchView(targetView) {
    Object.keys(views).forEach((key) => {
      if (views[key]) {
        views[key].classList.toggle('active', key === targetView);
      }
    });

    protoBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === targetView);
    });

    if (mainNav && mainNav.classList.contains('open')) {
      mainNav.classList.remove('open');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  protoBtns.forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  navTriggers.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetView = link.dataset.nav;
      const href = link.getAttribute('href');

      if (targetView === 'gro') {
        e.preventDefault();
        switchView('gro');
      } else if (targetView === 'home') {
        const isHomeActive = views.home.classList.contains('active');
        if (!isHomeActive) {
          e.preventDefault();
          switchView('home');
          if (href && href.startsWith('#') && href !== '#inicio') {
            setTimeout(() => {
              const targetEl = document.querySelector(href);
              if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          }
        }
      }
    });
  });

  // 3. Interatividade das 6 Etapas do Método GRO
  const groStepsData = {
    1: {
      title: '1. Diagnóstico',
      desc: 'Compreensão da organização, de sua estrutura, objetivos, processos e ambiente regulatório e operacional.'
    },
    2: {
      title: '2. Mapeamento',
      desc: 'Identificação estruturada de riscos jurídicos, operacionais, financeiros, administrativos, patrimoniais e de conformidade.'
    },
    3: {
      title: '3. Priorização',
      desc: 'Avaliação técnica de probabilidade, impacto, criticidade e nível de exposição para orientar a alocação de esforços.'
    },
    4: {
      title: '4. Governança',
      desc: 'Definição clara de responsabilidades, políticas internas, procedimentos, alçadas decisórias e arquitetura de controles.'
    },
    5: {
      title: '5. Compliance e Tratamento',
      desc: 'Implementação de medidas preventivas, controles, planos de ação corretivos e mecanismos contínuos de conformidade.'
    },
    6: {
      title: '6. Performance e Monitoramento',
      desc: 'Acompanhamento de resultados, indicadores de desempenho, execução dos planos de ação e evolução do ambiente de riscos em ciclo contínuo.'
    }
  };

  const stepButtons = document.querySelectorAll('.gro-step-btn');
  const detailBadge = document.querySelector('.detail-badge');
  const detailTitle = document.getElementById('detailTitle');
  const detailDesc = document.getElementById('detailDesc');

  stepButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const stepNum = btn.dataset.step;
      const data = groStepsData[stepNum];

      if (!data) return;

      stepButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      detailBadge.textContent = `ETAPA 0${stepNum} DE 06 • CICLO CONTÍNUO`;
      detailTitle.textContent = data.title;
      detailDesc.textContent = data.desc;
    });
  });

  // 4. Simulação segura do formulário de contato (Fase de Protótipo)
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      formFeedback.textContent =
        'Mensagem validada no protótipo. Na Fase 3, este formulário será integrado ao back-end seguro com proteção antispam e envio oficial.';
      contactForm.reset();
    });
  }
});
