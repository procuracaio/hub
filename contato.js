// Janela "Conversar no WhatsApp" do Estúdio Caio Pires (dez/2026).
//
// Qualquer elemento com o atributo data-whats abre a janela. Nela a pessoa responde 3 perguntas de
// toque (o que precisa, para quando, se o investimento cabe) e o WhatsApp do estúdio abre com a
// mensagem já escrita. O pré-briefing (/comecar/) continua como opção para quem prefere escrever.
//
// Atributos opcionais no botão:
//   data-whats-precisa="identidade|site|redesign|ambos"  já deixa a 1ª pergunta marcada
//   data-whats-simbolo="07"                              cita o símbolo de onde a pessoa veio
// Sem JavaScript, o link continua levando ao pré-briefing (href="comecar/").
//
// Medição: window.cpConversao('whatsapp_site') (anuncios.js) quando a pessoa segue para o WhatsApp;
// window.cpAnotar('/whatsapp/abriu/') e ('/whatsapp/enviou/') (visitas.js) para o funil do sistema.
(function () {
  'use strict';
  var NUMERO = '5521968642896';
  var PERGUNTAS = [
    { id: 'precisa', titulo: 'O que você precisa?', opcoes: [
      ['identidade', 'Identidade visual', 'identidade visual'],
      ['site', 'Site', 'um site'],
      ['redesign', 'Redesign da marca', 'um redesign da minha marca'],
      ['ambos', 'Identidade e site', 'identidade visual e site']
    ] },
    { id: 'quando', titulo: 'Para quando?', opcoes: [
      ['mes', 'Este mês', ' para este mês'],
      ['tres', 'Próximos 3 meses', ' para os próximos 3 meses'],
      ['pesquisa', 'Estou pesquisando', ', ainda estou pesquisando']
    ] },
    { id: 'invest', titulo: 'Os projetos começam em R$ 1.000. Cabe no seu planejamento agora?', opcoes: [
      ['sim', 'Sim, cabe', ' O investimento a partir de R$ 1.000 cabe no meu planejamento.'],
      ['entender', 'Quero entender melhor', ' Quero entender melhor o investimento.']
    ] }
  ];

  var css = '' +
    '.cpw{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(17,17,17,.55)}' +
    '.cpw[hidden]{display:none}' +
    '.cpw-c{width:100%;max-width:520px;max-height:calc(100vh - 32px);overflow:auto;background:var(--paper,#FAFAF8);color:var(--ink,#111111);border-radius:18px;padding:26px 24px 22px;' +
      'font:400 16px/1.5 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.25)}' +
    '.cpw-t{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}' +
    '.cpw h2{font:600 26px/1.1 "Inter Tight","Helvetica Neue",Arial,sans-serif;letter-spacing:-.03em;margin:6px 0 0}' +
    '.cpw-l{font:500 12px/1.4 "JetBrains Mono",ui-monospace,Menlo,monospace;letter-spacing:.08em;text-transform:uppercase;color:var(--mute,#5C5C5A)}' +
    '.cpw-x{flex:none;width:40px;height:40px;border-radius:50%;border:1.5px solid var(--line2,#D2D2CE);background:transparent;color:inherit;font-size:20px;line-height:1;cursor:pointer}' +
    '.cpw-s{color:var(--mute,#5C5C5A);margin:10px 0 0;font-size:15px}' +
    '.cpw fieldset{border:0;margin:22px 0 0;padding:0}' +
    '.cpw legend{font-weight:600;font-size:16px;line-height:1.35;margin-bottom:10px;padding:0}' +
    '.cpw-o{display:flex;flex-wrap:wrap;gap:8px}' +
    '.cpw-o button{font-weight:500;font-size:15px;line-height:1;font-family:inherit;padding:12px 15px;border-radius:999px;border:1.5px solid var(--line2,#D2D2CE);background:transparent;color:inherit;cursor:pointer}' +
    '.cpw-o button:hover{border-color:var(--ink,#111111)}' +
    '.cpw-o button[aria-pressed="true"]{background:var(--ink,#111111);border-color:var(--ink,#111111);color:var(--paper,#FAFAF8)}' +
    '.cpw-a{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;margin-top:26px;padding:16px 20px;border-radius:999px;border:1.5px solid #16803D;' +
      'background:#16803D;color:#FFFFFF;font-weight:600;font-size:16px;line-height:1;font-family:inherit;text-decoration:none;cursor:pointer}' +
    '.cpw-a:hover{background:#126B33;border-color:#126B33}' +
    '.cpw-a[aria-disabled="true"]{opacity:.4;cursor:not-allowed}' +
    '.cpw-f{margin:14px 0 0;text-align:center;font-size:14px;color:var(--mute,#5C5C5A)}' +
    '.cpw-f a{color:inherit;text-underline-offset:3px}' +
    '.cpw :focus-visible{outline:2px solid var(--ink,#111111);outline-offset:3px}' +
    '@media (max-width:560px){.cpw{align-items:flex-end;padding:0}.cpw-c{max-width:none;border-radius:18px 18px 0 0;max-height:92vh;padding:22px 18px calc(18px + env(safe-area-inset-bottom,0px))}.cpw h2{font-size:23px}}';

  var box, botaoIr, linkForm, anterior, resp = {}, simbolo = '';

  function el(tag, attrs, txt) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (txt != null) e.textContent = txt;
    return e;
  }

  function montar() {
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    box = el('div', { class: 'cpw', hidden: '', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'cpwT' });
    var c = el('div', { class: 'cpw-c' });
    var topo = el('div', { class: 'cpw-t' });
    var tt = el('div');
    tt.appendChild(el('span', { class: 'cpw-l' }, 'Começar um projeto'));
    tt.appendChild(el('h2', { id: 'cpwT' }, 'Vamos conversar no WhatsApp'));
    var x = el('button', { type: 'button', class: 'cpw-x', 'aria-label': 'Fechar' }, '×');
    x.addEventListener('click', fechar);
    topo.appendChild(tt); topo.appendChild(x); c.appendChild(topo);
    c.appendChild(el('p', { class: 'cpw-s' }, 'Três toques e a mensagem já chega pronta para mim. Respondo pessoalmente.'));

    PERGUNTAS.forEach(function (q) {
      var fs = el('fieldset');
      fs.appendChild(el('legend', null, q.titulo));
      var g = el('div', { class: 'cpw-o' });
      q.opcoes.forEach(function (o) {
        var b = el('button', { type: 'button', 'aria-pressed': 'false', 'data-q': q.id, 'data-v': o[0] }, o[1]);
        b.addEventListener('click', function () { marcar(q.id, o[0]); });
        g.appendChild(b);
      });
      fs.appendChild(g); c.appendChild(fs);
    });

    botaoIr = el('a', { class: 'cpw-a', href: '#', target: '_blank', rel: 'noopener', 'aria-disabled': 'true', 'data-cp-qualificado': '' });
    botaoIr.innerHTML = 'Abrir o WhatsApp <span aria-hidden="true">↗</span>';
    botaoIr.addEventListener('click', ir);
    c.appendChild(botaoIr);
    var f = el('p', { class: 'cpw-f' }, 'Prefere responder com calma? ');
    linkForm = el('a', { href: '/comecar/' }, 'Preencher o pré-briefing');
    f.appendChild(linkForm); c.appendChild(f);

    box.appendChild(c);
    box.addEventListener('click', function (e) { if (e.target === box) fechar(); });
    document.addEventListener('keydown', function (e) {
      if (box.hidden) return;
      if (e.key === 'Escape') fechar();
      if (e.key === 'Tab') prender(e);
    });
    document.body.appendChild(box);
  }

  function marcar(q, v) {
    resp[q] = v;
    box.querySelectorAll('[data-q="' + q + '"]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === v)); });
    atualizar();
  }

  function texto(q, v) {
    for (var i = 0; i < PERGUNTAS.length; i++) if (PERGUNTAS[i].id === q)
      for (var j = 0; j < PERGUNTAS[i].opcoes.length; j++) if (PERGUNTAS[i].opcoes[j][0] === v) return PERGUNTAS[i].opcoes[j][2];
    return '';
  }

  function mensagem() {
    var m = 'Olá, Caio! Vim pelo site. Preciso de ' + texto('precisa', resp.precisa) + texto('quando', resp.quando) + '.' + texto('invest', resp.invest);
    if (simbolo) m += ' Gostei do símbolo ' + simbolo + ' do site.';
    return m + '\nMinha empresa é: ';
  }

  function pronto() { return !!(resp.precisa && resp.quando && resp.invest); }

  function atualizar() {
    if (pronto()) {
      botaoIr.href = 'https://wa.me/' + NUMERO + '?text=' + encodeURIComponent(mensagem());
      botaoIr.setAttribute('aria-disabled', 'false');
    } else {
      botaoIr.href = '#';
      botaoIr.setAttribute('aria-disabled', 'true');
    }
  }

  function ir(e) {
    if (!pronto()) {
      e.preventDefault();
      var fs = box.querySelectorAll('fieldset');
      for (var i = 0; i < fs.length; i++) if (!fs[i].querySelector('[aria-pressed="true"]')) { fs[i].querySelector('button').focus(); break; }
      return;
    }
    if (window.cpConversao) window.cpConversao('whatsapp_site');
    if (window.cpAnotar) window.cpAnotar('/whatsapp/enviou/');
    setTimeout(fechar, 300);
  }

  function prender(e) {
    var f = box.querySelectorAll('button, a[href]');
    if (!f.length) return;
    var a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }

  function abrir(origem) {
    if (!box) montar();
    anterior = document.activeElement;
    resp = {};
    box.querySelectorAll('[aria-pressed]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    var pre = origem && origem.getAttribute('data-whats-precisa');
    simbolo = (origem && origem.getAttribute('data-whats-simbolo')) || '';
    if (pre) marcar('precisa', pre);
    linkForm.href = '/comecar/' + (simbolo ? '?simbolo=' + encodeURIComponent(simbolo) : '');
    atualizar();
    box.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    var primeiro = box.querySelector(pre ? '[data-q="quando"]' : '[data-q="precisa"]');
    if (primeiro) primeiro.focus();
    if (window.cpAnotar) window.cpAnotar('/whatsapp/abriu/');
  }

  function fechar() {
    if (!box || box.hidden) return;
    box.hidden = true;
    document.documentElement.style.overflow = '';
    if (anterior && anterior.focus) anterior.focus();
  }

  window.cpWhats = abrir;
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('[data-whats]') : null;
    if (!a) return;
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return; // abrir em outra aba: segue o link do pré-briefing
    e.preventDefault();
    abrir(a);
  });
})();
