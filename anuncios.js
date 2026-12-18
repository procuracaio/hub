// Tag do Google Ads do Estúdio Caio Pires (conta 218-282-7609, tag AW-451239028).
//
// Mede duas conversões:
//   Pré-briefing enviado  (principal): disparada por comecar/index.html quando o bot confirma o envio,
//                                       com window.cpConversao('prebriefing').
//   WhatsApp pelo site    (principal): a pessoa respondeu as 3 perguntas da janela do contato.js e
//                                       seguiu para o WhatsApp, com window.cpConversao('whatsapp_site').
//   Clique no WhatsApp    (secundária): qualquer outro clique num link wa.me do site.
//
// Consentimento (LGPD): a tag começa com os cookies de anúncio NEGADOS (modo de consentimento do
// Google). Um aviso no rodapé pergunta uma vez; a escolha fica em localStorage ('cp_cookies' =
// 'sim' ou 'nao'). Sem aceite, o Google recebe só sinais sem cookies e estima as conversões.
// Para ver o aviso de novo: caiopires.com.br/?cookies
(function () {
  'use strict';
  var TAG = 'AW-451239028';
  var ROTULOS = {
    prebriefing: 'AW-451239028/J3pACImksc8dEPS4ldcB',
    whatsapp: 'AW-451239028/PBNfCMH8yrQaEPS4ldcB',
    whatsapp_site: 'AW-451239028/kQfiCIrUs88dEPS4ldcB'
  };
  var CHAVE = 'cp_cookies';

  function ler() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function gravar(v) { try { localStorage.setItem(CHAVE, v); } catch (e) { /* sem localStorage */ } }
  try { if (new URLSearchParams(location.search).has('cookies')) localStorage.removeItem(CHAVE); } catch (e) { /* segue */ }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  var NEGADO = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' };
  var LIBERADO = { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' };
  window.gtag('consent', 'default', NEGADO);
  if (ler() === 'sim') window.gtag('consent', 'update', LIBERADO);
  window.gtag('js', new Date());
  window.gtag('config', TAG);

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + TAG;
  document.head.appendChild(s);

  // Conversões
  var enviadas = {};
  window.cpConversao = function (nome) {
    if (!ROTULOS[nome]) return;
    if (nome !== 'whatsapp' && enviadas[nome]) return; // uma por visita
    enviadas[nome] = true;
    window.gtag('event', 'conversion', { send_to: ROTULOS[nome], value: 1.0, currency: 'BRL' });
  };
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href*="wa.me/"]') : null;
    if (a && !a.hasAttribute('data-cp-qualificado')) window.cpConversao('whatsapp');
  }, true);

  // Aviso de cookies
  if (ler()) return;
  function aviso() {
    var css = document.createElement('style');
    css.textContent =
      '.cp-ck{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin-inline:auto;' +
      'display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;padding:16px 18px;border-radius:14px;' +
      'background:#111111;color:#FAFAF8;font:400 14px/1.5 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;' +
      'box-shadow:0 10px 30px rgba(0,0,0,.18)}' +
      '.cp-ck p{margin:0;flex:1 1 260px}' +
      '.cp-ck a{color:#FAFAF8;text-underline-offset:3px}' +
      '.cp-ck div{display:flex;gap:8px}' +
      '.cp-ck button{font-weight:600;font-size:14px;line-height:1;font-family:inherit;padding:11px 16px;border-radius:999px;cursor:pointer;border:1.5px solid #FAFAF8}' +
      '.cp-ck .sim{background:#FAFAF8;color:#111111}' +
      '.cp-ck .nao{background:transparent;color:#FAFAF8}' +
      '.cp-ck button:focus-visible{outline:2px solid #FAFAF8;outline-offset:3px}';
    document.head.appendChild(css);
    var box = document.createElement('div');
    box.className = 'cp-ck';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Aviso de cookies');
    box.innerHTML = '<p>Usamos cookies do Google para medir os resultados dos nossos anúncios. Você pode aceitar ou recusar. <a href="/privacidade/">Saiba mais</a></p>' +
      '<div><button type="button" class="nao">Recusar</button><button type="button" class="sim">Aceitar</button></div>';
    box.querySelector('.sim').addEventListener('click', function () { gravar('sim'); window.gtag('consent', 'update', LIBERADO); box.remove(); });
    box.querySelector('.nao').addEventListener('click', function () { gravar('nao'); box.remove(); });
    document.body.appendChild(box);
  }
  if (document.body) aviso(); else document.addEventListener('DOMContentLoaded', aviso);
})();
