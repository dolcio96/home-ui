// home-ui · applica il tema salvato prima che la pagina si disegni, per evitare un lampo del tema sbagliato.
// Da includere nel <head> come script classico (non module, non defer):
//   <script src="…/home-ui/js/tema-iniziale.js"></script>
// File separato e non inline, così funziona con una Content-Security-Policy che ammette solo 'self'.
// Autonomo: non importa nulla. Le chiavi e i valori sono gli stessi di js/tema.js.
(function () {
  var chiavi = ['home-ui-tema', 'home-control-tema', 'casa-tema'];
  var tema = 'scuro';
  try {
    for (var chiave of chiavi) {
      var v = localStorage.getItem(chiave);
      if (v === 'scuro' || v === 'chiaro' || v === 'auto') {
        tema = v;
        break;
      }
    }
  } catch {
    // archiviazione non disponibile: tema predefinito
  }
  // "auto" lascia decidere al sistema (nessun data-theme).
  if (tema === 'chiaro') document.documentElement.dataset.theme = 'light';
  else if (tema === 'scuro') document.documentElement.dataset.theme = 'dark';
})();
