// ============================================================================
// Nysa : menu de gauche et barre du haut, communs à toutes les pages de l'appli (11/12/2026).
//
// Le menu et la barre du haut n'existent qu'ici. Chaque page ne contient que deux emplacements vides,
// suivis de ce script (chargé tout de suite après, sans attendre la fin de la page) :
//
//   <aside class="sidebar" data-nav="results"></aside>
//   <div class="main">
//     <div class="topbar"></div>                    (rempli ensuite par la page avec nysaTopbar(session))
//     <script src="app-shell.js"></script>
//
// 13/12/2026 : le logo du menu ramène à l'accueil du site (index.html).
// data-nav : entrée du menu à mettre en avant : new, results, instruments, compare, admin, studies,
//            notebook, hypotheses.
// Les identifiants utilisés par les pages sont conservés : userBox, userChip, userAvatar, userEmail,
// signOutBtn, loginLink, settingsLink, navAdminItem, navStudiesGroup.
// Les textes sont traduits par i18n.js (data-tx, data-i18n), chargé dans le <head>.
// Le style est dans app-shell.css. Le comportement sur petit écran et la révélation des entrées
// réservées (Administration, Études) restent dans menu.js.
// ============================================================================
(function(){
  var side = document.querySelector("aside.sidebar[data-nav]");
  var top = document.querySelector(".topbar");
  var page = side ? side.getAttribute("data-nav") : "";
  var I = {
    logo: "<span class=\"mark\"><svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g fill=\"#14213D\"><path d=\"M24 4A20 20 0 0 0 24 44V32.5A8.5 8.5 0 0 1 24 15.5Z\"/><rect x=\"24.4\" y=\"4.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"24.4\" y=\"8.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"24.4\" y=\"12.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"24.4\" y=\"32.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"24.4\" y=\"36.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"24.4\" y=\"40.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"28.4\" y=\"4.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"28.4\" y=\"8.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"28.4\" y=\"12.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"28.4\" y=\"32.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"28.4\" y=\"36.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"28.4\" y=\"40.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"32.4\" y=\"8.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"32.4\" y=\"12.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"32.4\" y=\"16.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"32.4\" y=\"20.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"32.4\" y=\"24.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"32.4\" y=\"28.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"32.4\" y=\"32.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"32.4\" y=\"36.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"36.4\" y=\"8.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"36.4\" y=\"12.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"36.4\" y=\"16.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"36.4\" y=\"20.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"36.4\" y=\"24.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"36.4\" y=\"28.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"36.4\" y=\"32.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"36.4\" y=\"36.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"40.4\" y=\"16.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"40.4\" y=\"20.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"40.4\" y=\"24.4\" width=\"3.2\" height=\"3.2\"/><rect x=\"40.4\" y=\"28.4\" width=\"3.2\" height=\"3.2\"/></g></svg></span>",
    new_: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 4.5l12 7.5-12 7.5z\"/></svg>",
    res: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"><path d=\"M4 20V10M12 20V4M20 20v-7\"/></svg>",
    ins: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"rotate(-30 12 10)\"><rect x=\"3.5\" y=\"7\" width=\"13\" height=\"6\" rx=\"1.2\"/><path d=\"M16.5 8h3v4h-3M7.5 7v6\"/></g><path d=\"M11.8 13.6 8 21M11.8 13.6V21M11.8 13.6 15.8 21\"/></svg>",
    cmp: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"1.5\"/><path d=\"M12 5v14M9 10l-2 2 2 2M15 10l2 2-2 2\"/></svg>",
    adm: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z\"/><path d=\"M9.5 12l2 2 3.5-4\"/></svg>",
    etu: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 7.5h16V19H4z\"/><path d=\"M9 7.5V5h6v2.5M4 12.5h16\"/></svg>",
    car: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z\"/><path d=\"M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z\"/><path d=\"M6.5 8h2.5M6.5 11h2.5M15 8h2.5M15 11h2.5\"/></svg>",
    hyp: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><ellipse cx=\"12\" cy=\"12\" rx=\"8.5\" ry=\"3.4\" transform=\"rotate(-20 12 12)\"/><circle cx=\"12\" cy=\"12\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/></svg>",
    help: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.5 9a2.5 2.5 0 1 1 3.2 2.4c-.9.3-1.2.9-1.2 1.8\"/><circle cx=\"12\" cy=\"16.6\" r=\".4\" fill=\"currentColor\" stroke=\"none\"/></svg>",
    set: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 13.5a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.04 1.56V20a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 8.96 18.34a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.56-1.04H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.66 8.96a1.7 1.7 0 0 0-.34-1.87l-.06-.06A2 2 0 1 1 7.09 4.2l.06.06a1.7 1.7 0 0 0 1.87.34H9a1.7 1.7 0 0 0 1.04-1.56V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1.04 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87V9a1.7 1.7 0 0 0 1.56 1.04H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.56 1.04z\"/></svg>"
  };
  function item(key, href, icon, label, extra){
    return "<a" + (key === page ? " class=\"active\" aria-current=\"page\"" : "") + " href=\"" + href + "\">" + icon +
      "<span data-tx>" + label + "</span>" + (extra || "") + "</a>";
  }
  if(side){
    side.id = side.id || "sideMenu";
    side.innerHTML =
      "<a class=\"brand\" href=\"index.html\" aria-label=\"Nysa\">" + I.logo + "<span><div class=\"name\">Nysa</div></span></a>" +
      "<a class=\"navnew" + (page === "new" ? " active" : "") + "\" href=\"simulations.html\">" + I.new_ + "<span data-tx>Nouvelle simulation</span></a>" +
      "<p class=\"navgroup first\" data-tx>Simulations</p>" +
      "<ul class=\"navlist\">" +
        "<li>" + item("results", "resultats.html", I.res, "Mes simulations") + "</li>" +
        "<li>" + item("instruments", "espace-personnel.html", I.ins, "Mes instruments") + "</li>" +
        "<li>" + item("compare", "comparaison.html", I.cmp, "Comparaison") + "</li>" +
        "<li id=\"navAdminItem\" hidden>" + item("admin", "admin.html", I.adm, "Administration") + "</li>" +
      "</ul>" +
      // Études : visible par tous (un exemple d'étude y est toujours présent, 11/12/2026)
      "<div id=\"navStudiesGroup\">" +
        "<p class=\"navgroup\" data-tx>Études</p>" +
        "<ul class=\"navlist\"><li>" + item("studies", "etudes.html", I.etu, "Études") + "</li></ul>" +
      "</div>" +
      "<p class=\"navgroup\" data-tx>Connaissances</p>" +
      "<ul class=\"navlist\">" +
        "<li><a class=\"soon\" href=\"#\" aria-disabled=\"true\">" + I.car + "<span data-tx>Carnet</span><em class=\"soontag\" data-i18n=\"nav.soon\">à venir</em></a></li>" +
        "<li>" + item("hypotheses", "hypotheses.html", I.hyp, "Hypothèses") + "</li>" +
      "</ul>" +
      "<div class=\"sidebar-bottom\">" +
        "<div data-lang-switch></div>" +
        "<ul class=\"navlist\">" +
          "<li><a href=\"mailto:contact@nysa-imaging.com\" data-nysa-help=\"general\">" + I.help + "<span data-i18n=\"nav.help\">Aide</span></a></li>" +
          // une seule fenêtre de paramètres, celle de l'espace personnel (ouverte directement par ?settings=1)
          "<li><a href=\"" + (page === "instruments" ? "#" : "espace-personnel.html?settings=1") + "\" id=\"settingsLink\">" + I.set + "<span data-i18n=\"nav.settings\">Paramètres</span></a></li>" +
        "</ul>" +
      "</div>";
  }
  if(top){
    // Rien n'est montré tant que la page ne sait pas qui est là : nysaTopbar(session) choisit ensuite
    // une seule des trois présentations (compte, invité, visiteur sans compte).
    top.innerHTML =
      "<span class=\"userbox\" id=\"userBox\" hidden>" +
        "<span class=\"userchip\" id=\"userChip\"><span class=\"avatar\" id=\"userAvatar\"></span><span id=\"userEmail\"></span></span>" +
      "</span>" +
      "<button class=\"iconbtn\" type=\"button\" id=\"signOutBtn\" hidden aria-label=\"Se déconnecter\" title=\"Se déconnecter\" data-i18n-aria=\"top.signout\" data-i18n-title=\"top.signout\">" +
        "<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"><path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/><path d=\"M16 17l5-5-5-5\"/><path d=\"M21 12H9\"/></svg>" +
      "</button>" +
      "<a class=\"topcta\" id=\"guestSignup\" href=\"login.html?signup=1\" hidden data-i18n=\"guest.create\">Créer un compte</a>" +
      "<a class=\"loginlink\" id=\"loginLink\" href=\"login.html\" hidden data-tx>Se connecter</a>";
  }

  // Barre du haut, la même sur toutes les pages (11/12/2026). Chaque page l'appelle une fois qu'elle connaît la session :
  //   compte connecté : initiales, adresse e-mail, bouton de déconnexion ;
  //   invité (essai sans compte) : « ? », « Invité », bouton « Créer un compte » ;
  //   visiteur sans compte (page publique) : lien « Se connecter ».
  // La dernière barre affichée est gardée dans l'onglet (sessionStorage, effacée à sa fermeture) : la page suivante
  // l'affiche tout de suite, sans attendre la vérification de la connexion, qui la corrige ensuite si besoin.
  var TOP_KEY = "nysa_topbar";
  window.nysaTopbar = function(session){
    var tr = (typeof t === "function") ? t : function(k){ return k; };
    function el(id){ return document.getElementById(id); }
    if(!el("userBox")) return;
    var isGuest = !!(session && session.guest), user = session && !isGuest && session.user;
    try{
      if(isGuest) sessionStorage.setItem(TOP_KEY, JSON.stringify({ guest: true }));
      else if(user) sessionStorage.setItem(TOP_KEY, JSON.stringify({ email: user.email || "" }));
      else sessionStorage.removeItem(TOP_KEY);
    }catch(e){ /* stockage bloqué : la barre s'affiche seulement après la vérification */ }
    el("userBox").hidden = !(isGuest || user);
    el("signOutBtn").hidden = !user;
    el("guestSignup").hidden = !isGuest;
    el("loginLink").hidden = !!(isGuest || user);
    if(isGuest){
      el("userEmail").textContent = tr("guest.name");
      el("userAvatar").textContent = "?";
    } else if(user){
      var email = user.email || "";
      el("userEmail").textContent = email;
      el("userAvatar").textContent = email.slice(0, 2).toUpperCase();
      var so = el("signOutBtn");
      if(!so.dataset.wired){
        so.dataset.wired = "1";
        so.addEventListener("click", function(){
          try{ sessionStorage.removeItem(TOP_KEY); }catch(e){}
          if(typeof signOut === "function") signOut();
        });
      }
    }
  };
  // Affichage immédiat de la dernière barre connue (corrigée ensuite par la page)
  try{
    var last = JSON.parse(sessionStorage.getItem(TOP_KEY) || "null");
    if(last && last.guest) window.nysaTopbar({ guest: true, user: { email: null } });
    else if(last && typeof last.email === "string") window.nysaTopbar({ user: { email: last.email } });
  }catch(e){ /* rien en mémoire : la barre attend la vérification */ }
})();
