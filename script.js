// ── Ano no footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // ── Navbar scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    // ── Smooth scroll em todos os links âncora
    document.querySelectorAll('a[href^="#"], button[href^="#"]').forEach(el => {
      el.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
          closeDrawer();
        }
      });
    });

    // ── Hamburger / Drawer
    const hamburger = document.getElementById('hamburger');
    const drawer = document.getElementById('drawer');
    const overlay = document.getElementById('drawer-overlay');

    function closeDrawer() {
      hamburger.classList.remove('open');
      drawer.classList.remove('open');
      overlay.classList.remove('open');
    }

    hamburger.addEventListener('click', () => {
      const isOpen = drawer.classList.contains('open');
      if (isOpen) { closeDrawer(); }
      else {
        hamburger.classList.add('open');
        drawer.classList.add('open');
        overlay.classList.add('open');
      }
    });
    overlay.addEventListener('click', closeDrawer);

     // ── Fechar aside lateral (promo)
    const sidePromo = document.getElementById('side-promo');
    const sidePromoClose = document.getElementById('side-promo-close');
    if (sidePromoClose && sidePromo) {
      sidePromoClose.addEventListener('click', (e) => {
        e.preventDefault();
        sidePromo.classList.add('hidden');
      });
    }
    // ── Filtro de Portfólio
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioCards = document.querySelectorAll('.portfolio-card');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        portfolioCards.forEach(card => {
          if (filter === 'todos' || card.dataset.cat === filter) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });

    // ── Validação do Formulário
    function getVal(id) { return document.getElementById(id).value.trim(); }
    function setError(id, msg) {
      const input = document.getElementById(id);
      const errEl = document.getElementById(id + '-error');
      if (msg) {
        input.classList.add('input-error');
        errEl.textContent = msg;
      } else {
        input.classList.remove('input-error');
        errEl.textContent = '';
      }
    }

    document.getElementById('contact-form').addEventListener('submit', function(e) {
      e.preventDefault();
      let valid = true;

      const nome = getVal('nome');
      const email = getVal('email');
      const mensagem = getVal('mensagem');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!nome) { setError('nome', 'Nome é obrigatório.'); valid = false; }
      else { setError('nome', ''); }

      if (!email) { setError('email', 'E-mail é obrigatório.'); valid = false; }
      else if (!emailRegex.test(email)) { setError('email', 'E-mail inválido.'); valid = false; }
      else { setError('email', ''); }

      if (!mensagem) { setError('mensagem', 'Mensagem é obrigatória.'); valid = false; }
      else { setError('mensagem', ''); }

      if (valid) {
        document.getElementById('contact-form').style.display = 'none';
        document.getElementById('success-box').style.display = 'block';
      }
    });

    function resetForm() {
      document.getElementById('contact-form').reset();
      document.getElementById('contact-form').style.display = 'block';
      document.getElementById('success-box').style.display = 'none';
      ['nome','email','mensagem'].forEach(id => setError(id, ''));
    }

    // ── Agenda de Serviços Futuros
    // Edite/adicione meses aqui no formato "AAAA-MM". Cada mês recebe uma lista
    // de serviços com dia, categoria, título e descrição.
    const agendaData = {
      "2026-09": [
        { day: 8,  cat: "Edificação Comercial", title: "Início da obra — Torre Comercial Delta", desc: "Mobilização de equipe e início da fundação em Alphaville." },
        { day: 21, cat: "Consultoria Técnica",   title: "Laudo técnico — Galpão NovaLog",         desc: "Inspeção estrutural e emissão de laudo pericial." }
      ],
      "2026-10": [
        { day: 5,  cat: "Projeto Estrutural",    title: "Entrega de projeto — Clínica Vitalis",   desc: "Protocolo do projeto estrutural junto à prefeitura." },
        { day: 19, cat: "Edificação Residencial", title: "Início da obra — Condomínio Bosque Real", desc: "Início das fundações e terraplenagem do condomínio." }
      ],
      "2026-11": [
        { day: 3,  cat: "Obra Industrial",       title: "Início da obra — Galpão Industrial Sertão", desc: "Montagem da estrutura metálica e cobertura." },
        { day: 24, cat: "Infraestrutura Urbana", title: "Início das obras — Viaduto km 58",        desc: "Serviços preliminares e sinalização de obra." }
      ],
      "2026-12": [
        { day: 10, cat: "Gerenciamento de Obras", title: "Entrega — Torre Comercial Delta (etapa 1)", desc: "Conclusão da estrutura e início dos acabamentos." }
      ],
      "2027-01": [
        { day: 14, cat: "Edificação Comercial",  title: "Início da obra — Rede Fit Academia",      desc: "Reforma e adequação técnica da unidade." },
        { day: 28, cat: "Consultoria Técnica",   title: "Inspeção técnica — Condomínio Bosque Real", desc: "Vistoria de qualidade das fundações executadas." }
      ],
      "2027-02": [
        { day: 9,  cat: "Infraestrutura Urbana", title: "Entrega — Viaduto km 58",                 desc: "Finalização da obra e liberação para tráfego." }
      ]
    };

    const agendaMonthNames = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
    const agendaMonthAbbr = ['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'];
    const agendaMonths = Object.keys(agendaData).sort();

    const agendaMonthEl = document.getElementById('agenda-month');
    const agendaYearEl = document.getElementById('agenda-year');
    const agendaListEl = document.getElementById('agenda-list');
    const agendaPrevBtn = document.getElementById('agenda-prev');
    const agendaNextBtn = document.getElementById('agenda-next');

    let agendaIndex = 0;

    function renderAgenda() {
      const key = agendaMonths[agendaIndex];
      const [year, month] = key.split('-').map(Number);

      agendaMonthEl.textContent = agendaMonthNames[month - 1];
      agendaYearEl.textContent = year;

      const items = agendaData[key] || [];
      agendaListEl.innerHTML = '';

      if (items.length === 0) {
        agendaListEl.innerHTML = '<div class="agenda-empty">Nenhum serviço agendado para este mês.</div>';
      } else {
        items.forEach(item => {
          const el = document.createElement('div');
          el.className = 'agenda-item';
          el.innerHTML =
            '<div class="agenda-date"><span class="day">' + item.day + '</span>' +
            '<span class="mon">' + agendaMonthAbbr[month - 1] + '</span></div>' +
            '<div class="agenda-body">' +
              '<div class="agenda-cat">' + item.cat + '</div>' +
              '<div class="agenda-item-title">' + item.title + '</div>' +
              '<p class="agenda-item-desc">' + item.desc + '</p>' +
            '</div>';
          agendaListEl.appendChild(el);
        });
      }

      agendaPrevBtn.disabled = agendaIndex === 0;
      agendaNextBtn.disabled = agendaIndex === agendaMonths.length - 1;
    }

    if (agendaMonthEl && agendaListEl && agendaPrevBtn && agendaNextBtn) {
      agendaPrevBtn.addEventListener('click', () => {
        if (agendaIndex > 0) { agendaIndex--; renderAgenda(); }
      });
      agendaNextBtn.addEventListener('click', () => {
        if (agendaIndex < agendaMonths.length - 1) { agendaIndex++; renderAgenda(); }
      });
      renderAgenda();
    }