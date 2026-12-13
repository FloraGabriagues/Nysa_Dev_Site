// ============================================================================
// Nysa : données du carnet, une seule source.
// Une ligne par planche. L'accueil (cartes du carnet) et la page de chaque
// planche lisent ce fichier : le temps de lecture n'est écrit qu'ici.
//
//   min   : temps de lecture en minutes
//   live  : true quand la page de la planche est publiée
//   href  : adresse de la page de la planche
//
// Pour publier une planche : mettre live à true et renseigner href.
// ============================================================================
window.NYSA_CARNET = {
  "01": { min: 3, live: true, href: "planche-01.html" },
  "02": { min: 4 },
  "03": { min: 5 },
  "04": { min: 6 },
  "05": { min: 5 }
};

(function(){
  var C = window.NYSA_CARNET;
  function each(sel, fn){ Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  function run(){
    // Page d'une planche : <span data-min="01">3</span> min de lecture
    each("[data-min]", function(el){
      var d = C[el.getAttribute("data-min")];
      if(d && d.min) el.textContent = d.min;
    });
    // Accueil : cartes <article data-planche="01"> avec .du (durée) et .soonl (« bientôt »)
    each("[data-planche]", function(card){
      var d = C[card.getAttribute("data-planche")];
      if(!d) return;
      var du = card.querySelector(".du");
      if(du && d.min) du.textContent = d.min + " min";
      var soon = card.querySelector(".soonl");
      if(d.live && d.href && soon){
        var a = document.createElement("a");
        a.className = "read";
        a.setAttribute("data-tx", "");
        a.href = d.href;
        a.textContent = (typeof tx === "function") ? tx("Lire →") : "Lire →";
        soon.parentNode.replaceChild(a, soon);
      }
    });
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
