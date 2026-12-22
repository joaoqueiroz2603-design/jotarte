/* Comissões · JOJO_HTML

   Idioma: quem usa o navegador em português, ou está num fuso horário do Brasil,
   vê a página em português, com preços em reais. O resto vê em inglês, com preços em dólares.
   Os botões PT e EN no topo trocam na hora, e a escolha fica salva neste navegador.
   Para mandar o link já num idioma, use index.html?lang=pt ou index.html?lang=en.

   Visor: clicar numa arte abre ela grande, sem sair da página.
   Sem JavaScript, cada arte continua sendo um link para a imagem. */
(function () {
  'use strict';

  var CHAVE = 'comissoes.idioma';
  var TEXTOS = {
    pt: { titulo: 'Comissões · JOJO_HTML', visor: 'Arte ampliada', fechar: 'Fechar', anterior: 'Arte anterior', proxima: 'Próxima arte', de: ' de ' },
    en: { titulo: 'Commissions · JOJO_HTML', visor: 'Enlarged art', fechar: 'Close', anterior: 'Previous art', proxima: 'Next art', de: ' of ' }
  };
  var FUSOS_BRASIL = /^(America\/(Sao_Paulo|Rio_Branco|Manaus|Cuiaba|Campo_Grande|Belem|Fortaleza|Recife|Araguaina|Maceio|Bahia|Santarem|Porto_Velho|Boa_Vista|Eirunepe|Noronha)|Brazil\/)/;

  var raiz = document.documentElement;
  var idioma = 'en';
  var visor = null;
  var links = [];
  var atual = 0;
  var origem = null;

  function lerSalvo() {
    try { return window.localStorage.getItem(CHAVE); } catch (e) { return null; }
  }

  function salvar(valor) {
    try { window.localStorage.setItem(CHAVE, valor); } catch (e) { /* sem armazenamento: só não lembra a escolha */ }
  }

  function escolherIdioma() {
    var busca = '';
    try { busca = window.location.search || ''; } catch (e) { busca = ''; }
    var naUrl = /[?&]lang=(pt|en)(&|$)/i.exec(busca);
    if (naUrl) return naUrl[1].toLowerCase();

    var salvo = lerSalvo();
    if (salvo === 'pt' || salvo === 'en') return salvo;

    var principal = '';
    try { principal = (navigator.languages && navigator.languages[0]) || navigator.language || ''; } catch (e) { principal = ''; }
    if (/^pt(-|$)/i.test(principal)) return 'pt';

    var fuso = '';
    try { fuso = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { fuso = ''; }
    if (FUSOS_BRASIL.test(fuso)) return 'pt';

    return 'en';
  }

  function rotular(acao, texto) {
    var botao = visor.querySelector('[data-acao="' + acao + '"]');
    if (botao) botao.setAttribute('aria-label', texto);
  }

  function aplicar(novo) {
    idioma = TEXTOS[novo] ? novo : 'en';
    var t = TEXTOS[idioma];
    raiz.setAttribute('data-idioma', idioma);
    raiz.setAttribute('lang', idioma === 'pt' ? 'pt-BR' : 'en');
    document.title = t.titulo;

    var imagens = document.querySelectorAll('img[data-alt-' + idioma + ']');
    for (var i = 0; i < imagens.length; i++) imagens[i].alt = imagens[i].getAttribute('data-alt-' + idioma);

    var botoes = document.querySelectorAll('[data-escolher-idioma]');
    for (var j = 0; j < botoes.length; j++) {
      botoes[j].setAttribute('aria-pressed', botoes[j].getAttribute('data-escolher-idioma') === idioma ? 'true' : 'false');
    }

    if (visor) {
      visor.setAttribute('aria-label', t.visor);
      rotular('fechar', t.fechar);
      rotular('anterior', t.anterior);
      rotular('proxima', t.proxima);
      if (visor.open) mostrar(atual);
    }
  }

  function mostrar(indice) {
    atual = (indice + links.length) % links.length;
    var link = links[atual];
    var miniatura = link.querySelector('img');
    var imagem = visor.querySelector('.visor__img');
    imagem.src = link.getAttribute('href');
    imagem.alt = miniatura ? miniatura.alt : '';
    visor.querySelector('.visor__texto').textContent = link.getAttribute('data-legenda-' + idioma) || '';
    visor.querySelector('.visor__contador').textContent = (atual + 1) + TEXTOS[idioma].de + links.length;
  }

  function iniciarVisor() {
    var elemento = document.getElementById('visor');
    if (!elemento || typeof elemento.showModal !== 'function') return; // navegador antigo: os links abrem a imagem
    visor = elemento;
    links = Array.prototype.slice.call(document.querySelectorAll('[data-visor]'));

    links.forEach(function (link, indice) {
      link.addEventListener('click', function (evento) {
        // Ctrl/Cmd/Shift + clique: deixa o navegador abrir a imagem em outra aba
        if (evento.button !== 0 || evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;
        evento.preventDefault();
        origem = link;
        mostrar(indice);
        visor.showModal();
      });
    });

    visor.addEventListener('click', function (evento) {
      var alvo = evento.target;
      var botao = alvo && alvo.closest ? alvo.closest('[data-acao]') : null;
      if (botao) {
        var acao = botao.getAttribute('data-acao');
        if (acao === 'fechar') visor.close();
        else if (acao === 'anterior') mostrar(atual - 1);
        else if (acao === 'proxima') mostrar(atual + 1);
      } else if (alvo === visor) {
        visor.close(); // clique no fundo escuro
      }
    });

    visor.addEventListener('keydown', function (evento) {
      if (evento.key === 'ArrowLeft') { evento.preventDefault(); mostrar(atual - 1); }
      else if (evento.key === 'ArrowRight') { evento.preventDefault(); mostrar(atual + 1); }
    });

    // Esc também fecha (o próprio navegador cuida disso); ao fechar, o foco volta para a arte
    visor.addEventListener('close', function () {
      if (origem) origem.focus();
      origem = null;
    });
  }

  function iniciarBotoes() {
    var botoes = document.querySelectorAll('[data-escolher-idioma]');
    Array.prototype.forEach.call(botoes, function (botao) {
      botao.addEventListener('click', function () {
        aplicar(botao.getAttribute('data-escolher-idioma'));
        salvar(idioma);
      });
    });
  }

  function iniciar() {
    iniciarVisor();
    iniciarBotoes();
    aplicar(idioma);
  }

  aplicar(escolherIdioma()); // roda no topo da página, para não piscar no idioma errado
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
