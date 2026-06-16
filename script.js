/* ============ VIANCOR — script.js ============ */
(function(){
  'use strict';

  const WA_NUMBER = '5511997302078';

  function isMobileDevice(){
    return /Android|iPhone|iPad|iPod|IEMobile|Opera Mini/i.test(navigator.userAgent || '');
  }

  function buildWhatsAppUrl(message){
    const encodedMessage = encodeURIComponent(message || 'Olá! Gostaria de uma cotação.');

    // Desktop: abre diretamente no WhatsApp Web para evitar bloqueios em alguns navegadores, iframes e previews.
    if(!isMobileDevice()){
      return 'https://web.whatsapp.com/send?phone=' + WA_NUMBER + '&text=' + encodedMessage;
    }

    // Mobile: usa o link oficial curto, que direciona para o aplicativo quando disponível.
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodedMessage;
  }

  function openWhatsApp(message){
    const url = buildWhatsAppUrl(message);
    const opened = window.open(url, '_blank', 'noopener,noreferrer');

    // Fallback seguro quando o navegador bloqueia nova aba.
    if(!opened){
      window.location.assign(url);
    }
  }

  /* ===== Mobile menu ===== */
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  if(hamburger && nav){
    hamburger.addEventListener('click', function(){
      const open = nav.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){
        nav.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded','false');
      });
    });
  }

  /* ===== Phone mask (BR) ===== */
  function maskPhone(value){
    const v = value.replace(/\D/g,'').slice(0,11);
    if(v.length <= 2) return v;
    if(v.length <= 6) return '(' + v.slice(0,2) + ') ' + v.slice(2);
    if(v.length <= 10) return '(' + v.slice(0,2) + ') ' + v.slice(2,6) + '-' + v.slice(6);
    return '(' + v.slice(0,2) + ') ' + v.slice(2,7) + '-' + v.slice(7);
  }
  const phoneInput = document.getElementById('telefone');
  if(phoneInput){
    phoneInput.addEventListener('input', function(e){
      e.target.value = maskPhone(e.target.value);
    });
  }

  /* ===== Form submit ===== */
  const form = document.getElementById('cotacaoForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const nome = form.nome.value.trim();
      const telefone = form.telefone.value.trim();
      const email = form.email.value.trim();
      const tipo = form.tipo.value;
      const mensagem = form.mensagem.value.trim();

      const fields = [
        {el: form.nome, ok: nome.length >= 2},
        {el: form.telefone, ok: telefone.replace(/\D/g,'').length >= 10},
        {el: form.email, ok: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)},
        {el: form.tipo, ok: !!tipo}
      ];
      let valid = true;
      fields.forEach(function(f){
        f.el.classList.toggle('invalid', !f.ok);
        if(!f.ok) valid = false;
      });
      if(!valid){
        const first = fields.find(function(f){return !f.ok});
        if(first) first.el.focus();
        return;
      }
      const obs = mensagem || 'Sem observações.';
      const msg = 'Olá, sou ' + nome + '. Gostaria de solicitar uma cotação de ' + tipo + '. Meu telefone é ' + telefone + ', meu e-mail é ' + email + '. Observação: ' + obs;
      openWhatsApp(msg);
    });
    form.querySelectorAll('input, select, textarea').forEach(function(el){
      el.addEventListener('input', function(){ el.classList.remove('invalid'); });
      el.addEventListener('change', function(){ el.classList.remove('invalid'); });
    });
  }

  /* ===== Buttons with data-whatsapp ===== */
  document.querySelectorAll('[data-whatsapp]').forEach(function(btn){
    btn.addEventListener('click', function(e){
      e.preventDefault();
      openWhatsApp(btn.getAttribute('data-whatsapp') || 'Olá! Gostaria de uma cotação.');
    });
  });

  /* ===== Seguros render ===== */
  const SEGUROS = {
    'seguros-pf': [
      'Seguro Automóvel','Seguro Residencial','Seguro Saúde/Vida','Seguro Educacional','Seguro Fiança Locatícia'
    ],
    'seguros-emp': [
      'Seguro Empresarial','Seguro Patrimonial','Seguro Transporte','Seguro de Equipamentos Agrícolas','Seguro para Operador Portuário','Seguro RCTR-C / RCF-DC'
    ],
    'seguros-risk': [
      'Seguro de D&O','Seguro de EPL','Seguro de Erros e Omissões (E&O)','Seguro de Fraudes','Seguro de Garantia','Seguro de M&A','Seguro de Riscos de Engenharia','Seguro de Riscos Diversos','Seguro de Riscos Nomeados e Operacionais'
    ]
  };
  Object.keys(SEGUROS).forEach(function(id){
    const container = document.getElementById(id);
    if(!container) return;
    SEGUROS[id].forEach(function(nome){
      const card = document.createElement('div');
      card.className = 'seguro-card';
      card.innerHTML = '<div class="seguro-card__name">' + nome + '</div>' +
        '<button type="button" class="seguro-card__btn">Solicitar cotação →</button>';
      card.querySelector('button').addEventListener('click', function(){
        openWhatsApp('Olá, gostaria de solicitar uma cotação para ' + nome + '.');
      });
      container.appendChild(card);
    });
  });

  /* ===== Reveal on scroll ===== */
  if('IntersectionObserver' in window){
    const io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    },{threshold:.12});
    document.querySelectorAll('.section__head, .card-mini, .card-large, .diff-card, .partner-card, .contact-card, .feature-pill').forEach(function(el){
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  /* ===== Header shadow on scroll ===== */
  const header = document.querySelector('.header');
  if(header){
    const onScroll = function(){
      if(window.scrollY > 8) header.style.boxShadow = '0 6px 24px rgba(0,0,0,.06)';
      else header.style.boxShadow = '';
    };
    window.addEventListener('scroll', onScroll, {passive:true});
  }
})();