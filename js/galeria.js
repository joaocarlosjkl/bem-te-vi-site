/* Visualizador das telas: abre a imagem por cima da página, com fechar e setas.
   Sem nada de fora. Sem este script, o link abre a imagem sozinha (como antes). */
(function () {
  var links = Array.prototype.slice.call(
    document.querySelectorAll(".tela-destaque a, .galeria a, .foto-tela a")
  ).filter(function (a) { return a.querySelector("img"); });
  if (!links.length || !window.HTMLDialogElement) return;

  var d = document.createElement("dialog");
  d.className = "visor";
  d.setAttribute("aria-label", "Imagem ampliada");
  d.innerHTML =
    '<button class="visor-fechar" type="button" aria-label="Fechar">✕</button>' +
    '<button class="visor-seta visor-ant" type="button" aria-label="Anterior">‹</button>' +
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button class="visor-seta visor-prox" type="button" aria-label="Próxima">›</button>' +
    '<p class="visor-conta"></p>';
  document.body.appendChild(d);

  var img = d.querySelector("img"), leg = d.querySelector("figcaption"), conta = d.querySelector(".visor-conta");
  var atual = 0;

  function legenda(a) {
    var fig = a.closest("figure"), fc = fig && fig.querySelector("figcaption");
    return fc ? fc.textContent : a.querySelector("img").alt;
  }
  function mostrar(i) {
    atual = (i + links.length) % links.length;
    var a = links[atual];
    img.src = a.getAttribute("href");
    img.alt = a.querySelector("img").alt;
    leg.textContent = legenda(a);
    conta.textContent = (atual + 1) + " de " + links.length;
  }

  links.forEach(function (a, i) {
    a.addEventListener("click", function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      mostrar(i);
      d.showModal();
      document.documentElement.classList.add("visor-aberto");
    });
  });

  d.querySelector(".visor-fechar").addEventListener("click", function () { d.close(); });
  d.querySelector(".visor-ant").addEventListener("click", function () { mostrar(atual - 1); });
  d.querySelector(".visor-prox").addEventListener("click", function () { mostrar(atual + 1); });
  d.addEventListener("close", function () { document.documentElement.classList.remove("visor-aberto"); });
  // clique fora da imagem fecha
  d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
  d.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { mostrar(atual - 1); e.preventDefault(); }
    if (e.key === "ArrowRight") { mostrar(atual + 1); e.preventDefault(); }
  });
  // arrastar o dedo no celular
  var x0 = null;
  d.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  d.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) mostrar(atual + (dx < 0 ? 1 : -1));
  });
})();
