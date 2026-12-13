// ============================================================================
// Nysa — traduction de l'interface (français / anglais).
//
// Un seul fichier pour tous les textes du site. Chaque texte a une clé et ses
// deux versions côte à côte :
//
//     "login.h1": { fr: "Accès au simulateur complet", en: "Access the full simulator" },
//
// Dans une page :
//   - texte fixe :      <h1 data-i18n="login.h1">Accès au simulateur complet</h1>
//   - attribut :        data-i18n-ph (placeholder), data-i18n-title, data-i18n-aria, data-i18n-alt
//   - texte construit en JavaScript :  t("login.msg.created")
//   - pages très denses :              tx("texte français")  — voir la table I18N_TEXT plus bas
//   - avec une valeur :                t("auth.err.other", { msg: "…" })   →  « {msg} » dans le texte
//
// Les termes scientifiques (MTF, SNR, GSD, QE, PRNU, DSNU, WFE, iFoV, Nyquist…)
// et les unités ne sont pas traduits : ils s'écrivent pareil dans les deux langues.
//
// ----------------------------------------------------------------------------
// LANGUE AFFICHÉE (basculement fait le 06/10/2026)
//   - un nouveau visiteur voit le site en anglais (I18N_DEFAULT) ;
//   - le sélecteur EN / FR est visible partout (I18N_SWITCH) ;
//   - un utilisateur connecté a une langue de préférence, enregistrée avec
//     son compte : choisie à l'inscription, modifiable dans Paramètres ou par
//     le sélecteur. Elle s'applique à l'interface et aux e-mails.
// Pour revenir à un site tout en français : "fr" et false ci-dessous.
//
// AUTRES LANGUES (03/12/2026)
//   Le français et l'anglais restent dans ce fichier. Chaque autre langue a son
//   propre fichier, i18n/<code>.js (par exemple i18n/de.js), chargé seulement
//   quand cette langue est choisie. Un texte absent de ce fichier s'affiche en
//   anglais. Pour activer une langue : ajouter son code dans I18N_LANGS une fois
//   son fichier en place (fait le 03/12/2026 pour de, es, it).
// ============================================================================
var I18N_DEFAULT = "en";
var I18N_SWITCH = true;
var I18N_LANGS = ["en", "fr", "de", "es", "it"];
var I18N_EXTRA = { de: "de-DE", es: "es-ES", it: "it-IT" };   // langues à fichier séparé → format des dates
var I18N_STORAGE_KEY = "nysa_lang";

var I18N = {
  // ---------------- commun ----------------
  "brand.tagline":       { fr: "EO Imaging Engineering", en: "EO Imaging Engineering" },
  "lang.switch.label":   { fr: "Langue", en: "Language" },
  "lang.en":             { fr: "English", en: "English" },
  "lang.fr":             { fr: "Français", en: "Français" },
  "lang.de":             { fr: "Deutsch", en: "Deutsch" },
  "lang.es":             { fr: "Español", en: "Español" },
  "lang.it":             { fr: "Italiano", en: "Italiano" },
  "login.lang":          { fr: "Langue de l'interface et des e-mails", en: "Language for the interface and emails" },
  "settings.lang.label": { fr: "Langue", en: "Language" },
  "settings.lang.note":  { fr: "Langue de l'interface et des e-mails que vous recevez.", en: "Language of the interface and of the emails you receive." },
  "settings.lang.saving": { fr: "Enregistrement…", en: "Saving…" },
  "settings.lang.saved":  { fr: "Langue enregistrée", en: "Language saved" },
  "settings.lang.error":  { fr: "Enregistrement impossible. Réessayez.", en: "Could not save. Please try again." },
  "sim.banner":          { fr: "Vue simulée : {plan}", en: "Simulated view: {plan}" },
  "sim.exit":            { fr: "Quitter la simulation", en: "Exit simulation" },
  "sim.plan.free":       { fr: "gratuit", en: "free" },
  "sim.plan.beta":       { fr: "bêta", en: "beta" },
  "sim.plan.individuel": { fr: "individuel", en: "individual" },
  "sim.label":          { fr: "Voir comme", en: "View as" },
  "sim.note":           { fr: "Testez le site avec le plan d'un compte gratuit, bêta ou individuel. Vous restez administrateur.", en: "Test the site with the plan of a free, beta or individual account. You remain administrator." },
  "sim.opt.admin":      { fr: "Administrateur", en: "Administrator" },
  "sim.opt.free":       { fr: "Gratuit", en: "Free" },
  "sim.opt.beta":       { fr: "Bêta", en: "Beta" },
  "sim.opt.individuel": { fr: "Individuel", en: "Individual" },
  "sim.saving":         { fr: "Enregistrement…", en: "Saving…" },
  "sim.saved":          { fr: "Vue enregistrée", en: "View saved" },
  "sim.error":          { fr: "Enregistrement impossible. Réessayez.", en: "Could not save. Please try again." },
  "sub.badge.admin":    { fr: "Admin", en: "Admin" },
  "sub.admin.name":     { fr: "Administrateur", en: "Administrator" },
  "sub.admin.desc":     { fr: "Accès complet au simulateur", en: "Full access to the simulator" },
  // ---------------- onboarding (09/10/2026) ----------------
  "onb.aria": { fr: "Tutoriel", en: "Tutorial" },
  "onb.welcome.title": { fr: "Votre première simulation en moins de 5 minutes", en: "Your first simulation in under 5 minutes" },
  "onb.welcome.text": { fr: "Guidé pas à pas, avec un instrument d'exemple prêt à l'emploi. Rien à configurer.", en: "Guided step by step, with a ready-made example instrument. Nothing to set up." },
  "onb.welcome.s1.t": { fr: "Instrument", en: "Instrument" },
  "onb.welcome.s1.d": { fr: "Pupille, obstruction, détecteur : un instrument d'exemple est prêt.", en: "Pupil, obstruction, detector: an example instrument is ready." },
  "onb.welcome.s2.t": { fr: "Scénario", en: "Scenario" },
  "onb.welcome.s2.d": { fr: "Altitude, élévation solaire, cible.", en: "Altitude, sun elevation, target." },
  "onb.welcome.s3.t": { fr: "Image simulée", en: "Simulated image" },
  "onb.welcome.s3.d": { fr: "Image satellite, MTF, SNR.", en: "Satellite image, MTF, SNR." },
  "onb.v.optics": { fr: "Optique", en: "Optics" },
  "onb.v.detector": { fr: "Détecteur", en: "Detector" },
  "onb.v.electronics": { fr: "Électronique", en: "Electronics" },
  "onb.v.conditions": { fr: "Conditions d'acquisition", en: "Acquisition conditions" },
  "onb.v.date": { fr: "Date", en: "Date" },
  "onb.v.sun": { fr: "Heure solaire", en: "Solar time" },
  "onb.v.angle": { fr: "Angle de visée", en: "Viewing angle" },
  "onb.v.run": { fr: "Lancer la simulation", en: "Run simulation" },
  "onb.v.res": { fr: "Résolution", en: "Resolution" },
  "onb.welcome.explore": { fr: "Explorer par moi-même", en: "Explore on my own" },
  "onb.welcome.start": { fr: "Essayer maintenant", en: "Try it now" },
  "onb.step": { fr: "Étape {n} sur {total}", en: "Step {n} of {total}" },
  "onb.next": { fr: "Suivant", en: "Next" },
  "onb.quit": { fr: "Quitter le tutoriel", en: "Leave the tutorial" },
  "onb.quit.toast": { fr: "Tutoriel fermé. Vous pouvez le relancer depuis Paramètres.", en: "Tutorial closed. You can restart it from Settings." },
  "onb.intro": { fr: "Voici votre espace Nysa. À gauche, le menu : Instruments, Simulations et Résultats. Au centre, la liste de vos instruments. Prenez un instant pour regarder l'interface, puis cliquez sur « Suivant ».", en: "This is your Nysa workspace. On the left, the menu: Instruments, Simulations and Results. In the center, the list of your instruments. Take a moment to look around, then click \"Next\"." },
  "onb.s0": { fr: "C'est ici que vous créez vos instruments (bouton « Créer un instrument »). Pour ce tutoriel, un instrument d'exemple est déjà créé : nous allons l'utiliser.", en: "This is where you create your instruments (\"Create an instrument\" button). For this tutorial, an example instrument is already created: we will use it." },
  "onb.s0.none": { fr: "C'est ici que vous créez vos instruments. Le tutoriel utilise un instrument complet : si l'exemple a été supprimé, créez-en un d'abord.", en: "This is where you create your instruments. The tutorial uses a complete instrument: if the example was deleted, create one first." },
  "onb.s2b": { fr: "Très bien. Cliquez sur « Suivant ».", en: "Great. Click \"Next\"." },
  "onb.s6.c1": { fr: "La lumière de la scène traverse l'atmosphère.", en: "The light from the scene travels through the atmosphere." },
  "onb.s6.c2": { fr: "L'optique de votre instrument la focalise (flou, aberrations).", en: "Your instrument's optics focus it (blur, aberrations)." },
  "onb.s6.c3": { fr: "Le détecteur la convertit en électrons, avec ses bruits.", en: "The detector converts it into electrons, with its noises." },
  "onb.s6.c4": { fr: "L'électronique la numérise en niveaux de gris : vous obtenez l'image telle que votre instrument l'aurait acquise.", en: "The electronics digitize it into gray levels: you get the image as your instrument would have acquired it." },
  "onb.s1": { fr: "Passons à la simulation. Cliquez sur « Simulations » dans le menu.", en: "Let's move on to the simulation. Click \"Simulations\" in the menu." },
  "onb.s2": { fr: "Choisissez votre image source : cliquez sur la scène que vous voulez observer.", en: "Choose your source image: click the scene you want to observe." },
  "onb.s3": { fr: "Voici l'instrument d'exemple, déjà sélectionné. Cliquez sur « Suivant ».", en: "This is the example instrument, already selected. Click \"Next\"." },
  "onb.s3.none": { fr: "Aucun instrument complet n'est disponible pour le moment. Terminez-en un depuis « Instruments », puis relancez le tutoriel depuis les Paramètres.", en: "No complete instrument is available at the moment. Finish one from \"Instruments\", then restart the tutorial from Settings." },
  "onb.s4": { fr: "Voici les conditions dans lesquelles votre instrument va acquérir une image : altitude du satellite, élévation du soleil, temps d'intégration et nombre d'étages TDI. Les valeurs proposées conviennent pour une première simulation, vous n'avez rien à modifier.", en: "These are the conditions under which your instrument will acquire an image: satellite altitude, sun elevation, integration time and number of TDI stages. The proposed values are fine for a first simulation, you do not need to change anything." },
  "onb.s5": { fr: "Tout est prêt. Cliquez ici pour générer votre première image simulée.", en: "Everything is ready. Click here to generate your first simulated image." },
  "onb.s6": { fr: "Le calcul est en cours, il prend entre 1 et 2 minutes. Gardez cette page ouverte. Pendant ce temps, Nysa simule la chaîne complète de votre instrument :", en: "The computation is running, it takes between 1 and 2 minutes. Keep this page open. Meanwhile, Nysa simulates the complete chain of your instrument:" },
  "onb.s6.error": { fr: "La simulation a échoué. Cliquez sur « Précédent » pour la relancer, ou quittez le tutoriel.", en: "The simulation failed. Click \"Previous\" to run it again, or leave the tutorial." },
  "onb.s6.stopped": { fr: "La simulation a été interrompue. Cliquez sur « Précédent » pour la relancer, ou quittez le tutoriel.", en: "The simulation was interrupted. Click \"Previous\" to run it again, or leave the tutorial." },
  "onb.s6.savefail": { fr: "Le calcul est terminé, mais l'enregistrement du résultat a échoué. Utilisez le bouton de nouvel essai affiché sous la barre de progression.", en: "The computation is finished, but saving the result failed. Use the retry button shown below the progress bar." },
  "onb.s7": { fr: "Votre simulation est terminée. Cliquez ici pour découvrir l'image obtenue et les informations associées.", en: "Your simulation is complete. Click here to see the resulting image and the associated information." },
  "onb.s8": { fr: "Voici votre image simulée (à droite) à côté de l'image source (à gauche). Déplacez le curseur sur l'image pour les comparer.", en: "Here is your simulated image (right) next to the source image (left). Move the slider across the image to compare them." },
  "onb.s9": { fr: "Passons aux graphes. Cliquez sur l'onglet « MTF » : cette courbe montre la netteté de votre instrument, c'est-à-dire sa capacité à restituer les détails fins.", en: "Now the graphs. Click the \"MTF\" tab: this curve shows the sharpness of your instrument, that is its ability to render fine details." },
  "onb.s10": { fr: "Cliquez maintenant sur l'onglet « SNR » : il indique le rapport signal sur bruit, c'est-à-dire la qualité de l'image face au bruit.", en: "Now click the \"SNR\" tab: it gives the signal-to-noise ratio, that is the quality of the image against noise." },
  "onb.s11": { fr: "Voilà les indicateurs de qualité de votre instrument. Explorez-les à votre rythme, puis cliquez sur « Terminer ».", en: "These are the quality indicators of your instrument. Explore them at your own pace, then click \"Finish\"." },
  "onb.done": { fr: "Terminer", en: "Finish" },
  "onb.finish.title": { fr: "Première simulation terminée !", en: "First simulation complete!" },
  "onb.finish.text": { fr: "Vous pouvez maintenant explorer librement les fonctionnalités de Nysa et lancer d'autres simulations.", en: "You can now freely explore Nysa's features and run more simulations." },
  "onb.finish.btn": { fr: "Terminer le tutoriel", en: "Finish the tutorial" },
  "settings.tour.label": { fr: "Tutoriel", en: "Tutorial" },
  "settings.tour.btn": { fr: "Revoir le tutoriel", en: "Replay the tutorial" },
  "demo.h1":             { fr: "Simulez les images de votre <span class=\"cool\">satellite d'observation de la Terre</span>",
                           en: "Simulate&nbsp;the&nbsp;images&nbsp;of&nbsp;your&nbsp;<span class=\"cool\">Earth observation&nbsp;satellite</span>" },

  // ---------------- bandeau bêta (beta.js) ----------------
  "beta.chip":           { fr: "BÊTA", en: "BETA" },
  "beta.text":           { fr: "Nysa est en phase d'essai : certaines fonctions peuvent encore évoluer.",
                           en: "Nysa is in beta: some features may still change." },
  "beta.feedback":       { fr: "Une remarque ?", en: "Any feedback?" },

  // ---------------- fenêtre d'aide (aide.js) ----------------
  "help.general.title":  { fr: "Besoin d'aide ?", en: "Need help?" },
  "help.general.line1":  { fr: "Une question, un blocage, un résultat qui vous surprend ? Écrivez à l'adresse ci-dessous.",
                           en: "A question, a blocker, a result that surprises you? Write to the address below." },
  "help.general.line2":  { fr: "Vous pouvez également demander un accompagnement pour configurer votre premier instrument.",
                           en: "You can also ask for hands-on support to configure your first instrument." },
  "help.instrument.title": { fr: "Besoin d'aide pour configurer votre instrument ?",
                             en: "Need help configuring your instrument?" },
  "help.instrument.line1": { fr: "Je peux vous accompagner pendant une à deux heures pour construire votre première configuration dans Nysa.",
                             en: "I can work with you for an hour or two to build your first configuration in Nysa." },
  "help.instrument.line2": { fr: "Cet accompagnement est proposé à la demande : il n'est pas nécessaire pour utiliser le simulateur.",
                             en: "This support is available on request: it is not required to use the simulator." },
  "help.write":          { fr: "Écrire à {email}", en: "Email {email}" },
  "help.close":          { fr: "Fermer", en: "Close" },

  // ---------------- erreurs d'authentification (supabase-client.js) ----------------
  "auth.err.credentials": { fr: "E-mail ou mot de passe incorrect.", en: "Incorrect email or password." },
  "auth.err.exists":      { fr: "Un compte existe déjà avec cette adresse e-mail.",
                            en: "An account already exists with this email address." },
  "auth.err.pwd_short":   { fr: "Le mot de passe doit faire au moins 6 caractères.",
                            en: "The password must be at least 6 characters long." },
  "auth.err.email":       { fr: "Adresse e-mail invalide.", en: "Invalid email address." },
  "auth.err.unconfirmed": { fr: "Confirmez d'abord votre adresse e-mail (lien envoyé à l'inscription) avant de vous connecter.",
                            en: "Please confirm your email address first (link sent at sign-up) before signing in." },
  "auth.err.other":       { fr: "Une erreur est survenue : {msg}", en: "An error occurred: {msg}" },

  // ---------------- commun à l'espace connecté ----------------
  "common.close":        { fr: "Fermer", en: "Close" },
  "common.deleting":     { fr: "Suppression…", en: "Deleting…" },
  "common.error_msg":    { fr: "Erreur : {msg}", en: "Error: {msg}" },
  "time.today":          { fr: "aujourd'hui", en: "today" },
  "time.yesterday":      { fr: "hier", en: "yesterday" },
  "time.days_ago":       { fr: "il y a {n} jours", en: "{n} days ago" },

  // menu de gauche et barre du haut
  "nav.instruments":     { fr: "Instruments", en: "Instruments" },
  "nav.platform":        { fr: "Plateforme", en: "Platform" },
  "nav.simulations":     { fr: "Simulations", en: "Simulations" },
  "nav.results":         { fr: "Résultats", en: "Results" },
  // 13/11/2026 : page Comparaison (2 à 4 résultats)
  "nav.compare":         { fr: "Comparaison", en: "Comparison" },
  "cmpr.doc_title":      { fr: "Comparaison | Nysa", en: "Comparison | Nysa" },
  "cmpr.h1":             { fr: "Comparer des résultats", en: "Compare results" },
  "cmpr.sub":            { fr: "Mettez 2 à 4 résultats côte à côte.", en: "Put 2 to 4 results side by side." },
  "cmpr.btn":            { fr: "Comparer ({n})", en: "Compare ({n})" },
  "cmpr.limit":          { fr: "4 résultats au maximum.", en: "4 results at most." },
  "cmpr.empty.a":        { fr: "Il faut au moins 2 résultats pour comparer. Lancez une ", en: "You need at least 2 results to compare. Run a " },
  "cmpr.empty.link":     { fr: "simulation", en: "simulation" },
  "cmpr.empty.b":        { fr: " pour en créer.", en: " to create more." },
  "cmpr.load_error":     { fr: "Impossible de charger les résultats.", en: "The results could not be loaded." },
  "cmpr.missing":        { fr: "Un ou plusieurs résultats choisis n'existent plus.", en: "One or more chosen results no longer exist." },
  "cmpr.pick_title":     { fr: "Résultats disponibles", en: "Available results" },
  "cmpr.pick_hint":      { fr: "Choisissez 2 à 4 résultats. Le numéro donne l'ordre de choix.", en: "Choose 2 to 4 results. The number shows the order of choice." },
  "cmpr.need":           { fr: "Choisissez au moins 2 résultats ci-dessus.", en: "Choose at least 2 results above." },
  "cmpr.mode.slider":    { fr: "Curseur", en: "Slider" },
  "cmpr.mode.mosaic":    { fr: "Mosaïque", en: "Mosaic" },
  "cmpr.left":           { fr: "Gauche", en: "Left" },
  "cmpr.right":          { fr: "Droite", en: "Right" },
  "cmpr.panel.display":  { fr: "Affichage", en: "Display" },
  "cmpr.lv.title":       { fr: "Contraste (toutes les images)", en: "Contrast (all images)" },
  "cmpr.lv.min":         { fr: "Min", en: "Min" },
  "cmpr.lv.max":         { fr: "Max", en: "Max" },
  "cmpr.lv.auto":        { fr: "Auto (p2/p98 communs)", en: "Auto (shared p2/p98)" },
  "cmpr.lv.reset":       { fr: "Réinitialiser", en: "Reset" },
  "cmpr.lv.note":        { fr: "Même fenêtre pour toutes les images, sur l'échelle 0 à 255 des images enregistrées.", en: "Same window for all images, on the 0 to 255 scale of the saved images." },
  "cmpr.lv.note_dn":     { fr: "Valeurs brutes (DN) du convertisseur, même fenêtre pour toutes les images : 0 à {max}.", en: "Raw converter values (DN), same window for all images: 0 to {max}." },
  "cmpr.lv.note_bits":   { fr: "Valeurs brutes indisponibles : image enregistrée (8 bits) mise à l'échelle 0 à {max}.", en: "Raw values unavailable: saved 8-bit image scaled to 0 to {max}." },
  "cmpr.lv.na":          { fr: "Réglage indisponible : le navigateur ne peut pas lire les pixels de ces images.", en: "Unavailable: the browser cannot read the pixels of these images." },
  "cmpr.band.title":     { fr: "Bande", en: "Band" },
  "cmpr.sat.chk":        { fr: "Pixels saturés en magenta", en: "Saturated pixels in magenta" },
  "cmpr.sat.rgb":        { fr: "Disponible pour une bande seule (rouge, vert ou bleu).", en: "Available for a single band (red, green or blue)." },
  "cmpr.sat.missing":    { fr: "Masque de saturation absent pour {n} résultat(s) : ils s'affichent sans magenta.", en: "No saturation mask for {n} result(s): they are shown without magenta." },
  "cmpr.sat.loading":    { fr: "Chargement des masques…", en: "Loading masks…" },
  "cmpr.ann.title":      { fr: "Annotations", en: "Annotations" },
  "cmpr.ann.rect":       { fr: "Rectangle", en: "Rectangle" },
  "cmpr.ann.circle":     { fr: "Cercle", en: "Circle" },
  "cmpr.ann.repeat":     { fr: "Répéter sur tous les résultats", en: "Repeat on all results" },
  "cmpr.ann.undo":       { fr: "Annuler", en: "Undo" },
  "cmpr.ann.clear":      { fr: "Tout effacer", en: "Clear all" },
  "cmpr.ann.hint":       { fr: "Choisissez un outil, puis tracez sur l'image : rectangle d'un coin à l'autre, cercle du centre vers le bord.", en: "Pick a tool, then draw on the image: rectangle from corner to corner, circle from the center outwards." },
  "cmpr.ov.title":       { fr: "Incrustations", en: "Overlays" },
  "cmpr.ov.scale":       { fr: "Échelle", en: "Scale bar" },
  "cmpr.ov.hint":        { fr: "Cliquez sur une étiquette dans l'image pour modifier son texte (nom et ligne de métriques).", en: "Click a label in the image to edit its text (name and metrics line)." },
  "cmpr.ov.reset":       { fr: "Réinitialiser les étiquettes", en: "Reset labels" },
  "cmpr.exp.title":      { fr: "Export vidéo (mp4)", en: "Video export (mp4)" },
  "cmpr.exp.sweep":      { fr: "Balayage", en: "Sweep" },
  "cmpr.exp.seq":        { fr: "Séquence", en: "Sequence" },
  "cmpr.exp.duration":   { fr: "Durée", en: "Duration" },
  "cmpr.exp.go":         { fr: "Exporter en mp4", en: "Export as mp4" },
  "cmpr.exp.sweep_info": { fr: "Le curseur balaie les deux résultats de l'affichage Curseur (Gauche et Droite).", en: "The slider sweeps the two results of the Slider view (Left and Right)." },
  "cmpr.exp.seq_info":   { fr: "Les résultats défilent dans l'ordre de choix : 1,5 s chacun, fondu de 0,3 s. Étiquettes et annotations suivent leur résultat.", en: "Results play in the order chosen: 1.5 s each, 0.3 s crossfade. Labels and annotations follow their result." },
  "cmpr.exp.prep":       { fr: "Préparation…", en: "Preparing…" },
  "cmpr.exp.progress":   { fr: "Enregistrement {n} %", en: "Recording {n} %" },
  "cmpr.exp.encoding":   { fr: "Encodage…", en: "Encoding…" },
  "cmpr.exp.done":       { fr: "Vidéo enregistrée.", en: "Video saved." },
  "cmpr.exp.error":      { fr: "Échec de l'export vidéo.", en: "Video export failed." },
  "cmpr.tab.image":      { fr: "Image", en: "Image" },
  "cmpr.tab.perf":       { fr: "Performances", en: "Performance" },
  "cmpr.perf.diff":      { fr: "Seulement les différences", en: "Differences only" },
  "cmpr.perf.legend":    { fr: "Meilleure valeur en turquoise : MTF et SNR les plus grands, GSD et pixels saturés les plus petits.", en: "Best value in turquoise: highest MTF and SNR, lowest GSD and saturated pixels." },
  "cmpr.perf.same":      { fr: "Aucune différence entre ces résultats.", en: "No difference between these results." },
  "cmpr.perf.scene":     { fr: "Ces résultats n'ont pas la même scène : les écarts de MTF et de SNR dépendent aussi de la scène, pas seulement de l'instrument.", en: "These results do not share the same scene: MTF and SNR differences also depend on the scene, not only on the instrument." },
  "cmpr.perf.loading":   { fr: "Chargement des performances…", en: "Loading performance data…" },
  "cmpr.perf.error":     { fr: "Impossible de charger les performances.", en: "Performance data could not be loaded." },
  "cmpr.gr.mtf":         { fr: "MTF", en: "MTF" },
  "cmpr.gr.hist":        { fr: "Histogramme", en: "Histogram" },
  "cmpr.gr.budget":      { fr: "Budget de bruit (SNR)", en: "Noise budget (SNR)" },
  "cmpr.perf.nobudget":  { fr: "Graphique absent pour ce résultat.", en: "No plot for this result." },
  "cmpr.g.cond":         { fr: "Conditions", en: "Conditions" },
  "cmpr.g.opt":          { fr: "Optique", en: "Optics" },
  "cmpr.g.det":          { fr: "Détecteur et électronique", en: "Detector and electronics" },
  "cmpr.g.band":         { fr: "Par bande", en: "Per band" },
  "nav.soon":            { fr: "à venir", en: "soon" },            // menu étroit : « coming soon » passait sur deux lignes
  "common.coming_soon":  { fr: "à venir", en: "coming soon" },
  "nav.help":            { fr: "Aide", en: "Help" },
  "nav.settings":        { fr: "Paramètres", en: "Settings" },
  "top.signout":         { fr: "Se déconnecter", en: "Sign out" },

  // scènes (le nom français est celui enregistré avec chaque résultat)
  "scene.Ville":         { fr: "Ville", en: "City" },
  "scene.Avion":         { fr: "Avion", en: "Aircraft" },
  "scene.Port":          { fr: "Port", en: "Port" },

  // types d'instrument

  // ---------------- espace personnel (espace-personnel.html) ----------------
  "home.doc_title":      { fr: "Espace personnel | Nysa", en: "My workspace | Nysa" },
  "home.eyebrow":        { fr: "Simulations", en: "Simulations" },
  "home.h1":             { fr: "Mes instruments", en: "My instruments" },
  "home.sub":            { fr: "Créez, configurez et gérez vos instruments d'imagerie.",
                           en: "Create, configure and manage your imaging instruments." },
  "home.create":         { fr: "+ Créer un instrument", en: "+ Create instrument" },
  "home.activity":       { fr: "Activité récente", en: "Recent activity" },
  "home.doc":            { fr: "Documentation", en: "Documentation" },
  "home.hero.h2a":       { fr: "Analysez la performance de vos", en: "Analyze the performance of your" },
  "home.hero.h2b":       { fr: "instruments d'imagerie", en: "imaging instruments" },
  "home.hero.p":         { fr: "Créez vos instruments, configurez vos scénarios et obtenez des métriques détaillées sur la qualité de vos images.",
                           en: "Create your instruments, configure your scenarios and get detailed metrics on the quality of your images." },
  "home.hero.link":      { fr: "Voir les hypothèses physiques du modèle →", en: "See the model's physical assumptions →" },
  "home.confirm.delete_one":  { fr: "Supprimer l'instrument « {name} » ? Il peut être restauré sur demande pendant 30 jours.",
                                en: "Delete the instrument “{name}”? It can be restored on request for 30 days." },
  // 12/10/2026 : sélection multiple et suppression groupée (résultats, instruments)
  "sel.btn":             { fr: "Sélectionner", en: "Select" },
  "sel.cancel":          { fr: "Annuler", en: "Cancel" },
  "sel.all":             { fr: "Tout sélectionner", en: "Select all" },
  "sel.none":            { fr: "Tout désélectionner", en: "Deselect all" },
  "sel.delete":          { fr: "Supprimer ({n})", en: "Delete ({n})" },
  "sel.count_one":       { fr: "{n} sélectionné", en: "{n} selected" },
  "sel.count_many":      { fr: "{n} sélectionnés", en: "{n} selected" },
  "sel.progress":        { fr: "Suppression {i} / {n}…", en: "Deleting {i} / {n}…" },
  "sel.confirm.results_one":  { fr: "Supprimer définitivement ce résultat ? Cette action est irréversible.",
                                en: "Permanently delete this result? This cannot be undone." },
  "sel.confirm.results_many": { fr: "Supprimer définitivement ces {n} résultats ? Cette action est irréversible.",
                                en: "Permanently delete these {n} results? This cannot be undone." },
  "sel.confirm.inst_one":     { fr: "Supprimer cet instrument ? Il peut être restauré sur demande pendant 30 jours.",
                                en: "Delete this instrument? It can be restored on request for 30 days." },
  "sel.confirm.inst_many":    { fr: "Supprimer ces {n} instruments ? Ils peuvent être restaurés sur demande pendant 30 jours.",
                                en: "Delete these {n} instruments? They can be restored on request for 30 days." },
  "sel.partial":         { fr: "{ok} supprimé(s), {fail} en échec. Réessayez pour les restants.",
                           en: "{ok} deleted, {fail} failed. Try again for the remaining ones." },
  // 12/10/2026 : limite de simulations par semaine glissante (plan bêta)
  "sim.quota":           { fr: "Simulations cette semaine", en: "Simulations this week" },
  "sim.quota.full":      { fr: "Limite de {max} simulations atteinte. Prochaine place libre le {date}.",
                           en: "Limit of {max} simulations reached. Next slot available on {date}." },
  "api.weekly_limit":    { fr: "Limite hebdomadaire de simulations atteinte pour votre compte. Une place se libère dans les jours qui suivent.",
                           en: "Weekly simulation limit reached for your account. A slot frees up in the coming days." },
  "home.prompt.rename":  { fr: "Nouveau nom :", en: "New name:" },
  "home.copy_suffix":    { fr: " (copie)", en: " (copy)" },
  "home.err.delete":     { fr: "La suppression a échoué : {msg}", en: "Deletion failed: {msg}" },
  "home.err.rename":     { fr: "Le renommage a échoué : {msg}", en: "Renaming failed: {msg}" },
  "home.err.duplicate":  { fr: "La duplication a échoué.", en: "Duplication failed." },
  "home.err.duplicate_msg": { fr: "La duplication a échoué : {msg}", en: "Duplication failed: {msg}" },

  // cartes d'instrument
  "home.car.prev":      { fr: "Instruments précédents", en: "Previous instruments" },
  "home.car.next":      { fr: "Instruments suivants", en: "Next instruments" },
  "home.search.ph":      { fr: "Rechercher un instrument…", en: "Search for an instrument…" },
  "home.filter.status":  { fr: "Filtrer par état", en: "Filter by status" },
  "home.filter.all":     { fr: "Tous les instruments", en: "All instruments" },
  "home.filter.complete": { fr: "Complets", en: "Complete" },
  "home.filter.draft":   { fr: "Brouillons", en: "Drafts" },
  "home.count_one":      { fr: "{n} instrument", en: "{n} instrument" },
  "home.count_many":     { fr: "{n} instruments", en: "{n} instruments" },
  "inst.nomatch":        { fr: "Aucun instrument ne correspond à ces filtres.", en: "No instrument matches these filters." },
  "inst.empty.title":    { fr: "Aucun instrument", en: "No instrument yet" },
  "inst.empty.sub":      { fr: "Créez votre premier instrument pour commencer.", en: "Create your first instrument to get started." },
  "inst.missing":        { fr: "Il manque : {list}", en: "Missing: {list}" },
  "inst.draft.desc":     { fr: "Instrument à compléter avant de pouvoir lancer une simulation.",
                           en: "Complete this instrument before you can run a simulation." },
  "inst.badge.draft":    { fr: "Brouillon", en: "Draft" },
  "inst.menu.options":   { fr: "Options", en: "Options" },
  "inst.menu.rename":    { fr: "Renommer", en: "Rename" },
  "inst.menu.duplicate": { fr: "Dupliquer", en: "Duplicate" },
  "inst.menu.delete":    { fr: "Supprimer", en: "Delete" },
  "inst.config.incomplete": { fr: "Configuration incomplète", en: "Configuration incomplete" },
  "inst.config.complete":   { fr: "Configuration complète", en: "Configuration complete" },
  "inst.modified":       { fr: "Modifié le {date}", en: "Modified {date}" },
  "inst.created":        { fr: "Créé le {date}", en: "Created {date}" },
  "inst.open":           { fr: "Ouvrir →", en: "Open →" },
  "inst.complete_cta":   { fr: "Compléter →", en: "Complete →" },

  // activité récente
  "activity.inst_saved":   { fr: "Instrument enregistré", en: "Instrument saved" },
  "activity.result_saved": { fr: "Résultat sauvegardé ({scene})", en: "Result saved ({scene})" },
  "activity.inst_deleted": { fr: " · instrument supprimé", en: " · instrument deleted" },
  "activity.none":         { fr: "Aucune activité ces {n} derniers jours", en: "No activity in the last {n} days" },

  // paramètres
  "settings.title":         { fr: "Paramètres", en: "Settings" },
  "settings.rail.account":  { fr: "Compte", en: "Account" },
  "settings.rail.pwd":      { fr: "Mot de passe", en: "Password" },
  "settings.rail.sub":      { fr: "Abonnement", en: "Subscription" },
  "settings.rail.delete":   { fr: "Suppression", en: "Delete account" },
  "settings.account.h":     { fr: "Compte", en: "Account" },
  "settings.account.p":     { fr: "Vos informations personnelles et votre adresse e-mail", en: "Your personal information and email address" },
  "settings.account.email": { fr: "E-mail", en: "Email" },
  "settings.account.since": { fr: "Membre depuis", en: "Member since" },
  "settings.pwd.h":         { fr: "Mot de passe", en: "Password" },
  "settings.pwd.p":         { fr: "Modifiez votre mot de passe pour sécuriser votre compte", en: "Change your password to keep your account secure" },
  "settings.pwd.new":       { fr: "Nouveau mot de passe", en: "New password" },
  "settings.pwd.ph":        { fr: "8 caractères minimum", en: "At least 8 characters" },
  "settings.pwd.confirm":   { fr: "Confirmer le nouveau mot de passe", en: "Confirm new password" },
  "settings.pwd.btn":       { fr: "Mettre à jour le mot de passe", en: "Update password" },
  "pwd.min":                { fr: "8 caractères minimum.", en: "At least 8 characters." },
  "pwd.mismatch":           { fr: "Les mots de passe ne correspondent pas.", en: "The passwords do not match." },
  "pwd.updating":           { fr: "Mise à jour…", en: "Updating…" },
  "pwd.done":               { fr: "Mot de passe mis à jour.", en: "Password updated." },
  "settings.sub.h":         { fr: "Abonnement", en: "Subscription" },
  "settings.sub.p":         { fr: "Votre offre et vos options d'abonnement", en: "Your plan and subscription options" },
  "settings.del.h":         { fr: "Supprimer mon compte", en: "Delete my account" },
  "settings.del.p":         { fr: "Effacement immédiat et définitif de toutes vos données", en: "Immediate and permanent erasure of all your data" },
  "settings.del.li1":       { fr: "Vos instruments, vos résultats et leurs images sont effacés immédiatement, sans récupération possible.",
                              en: "Your instruments, your results and their images are erased immediately, with no possible recovery." },
  "settings.del.li2":       { fr: "Votre abonnement est arrêté tout de suite : aucun nouveau prélèvement, et la période déjà payée n'est pas remboursée.",
                              en: "Your subscription is stopped right away: no further charge, and the period already paid is not refunded." },
  "settings.del.li3":       { fr: "Vos factures restent conservées par notre prestataire de paiement (Stripe), comme l'exigent nos obligations comptables.",
                              en: "Your invoices remain stored by our payment provider (Stripe), as required by our accounting obligations." },
  "settings.del.label":     { fr: "Pour confirmer, tapez {word}", en: "To confirm, type {word}" },
  "settings.del.word":      { fr: "SUPPRIMER", en: "DELETE" },
  "settings.del.btn":       { fr: "Supprimer définitivement mon compte", en: "Permanently delete my account" },
  "settings.del.busy":      { fr: "Suppression en cours, ne fermez pas cette page…", en: "Deletion in progress, do not close this page…" },
  "settings.del.fail":      { fr: "La suppression n'a pas pu aller au bout. Votre compte existe toujours : réessayez, et contactez-nous si l'erreur persiste.",
                              en: "The deletion could not be completed. Your account still exists: try again, and contact us if the error persists." },

  // abonnement et accès bêta
  "sub.badge.beta":        { fr: "Bêta", en: "Beta" },
  "sub.beta.name":         { fr: "Accès bêta", en: "Beta access" },
  "sub.beta.desc":         { fr: "Gratuit pendant la phase d'essai", en: "Free during the trial phase" },
  "sub.beta.until":        { fr: "Votre accès bêta est actif jusqu'au {date}.", en: "Your beta access is active until {date}." },
  "sub.beta.active":       { fr: "Votre accès bêta est actif.", en: "Your beta access is active." },
  "sub.beta.ended.name":   { fr: "Accès bêta terminé", en: "Beta access ended" },
  "sub.beta.ended.desc":   { fr: "La phase d'essai est terminée", en: "The trial phase is over" },
  "sub.beta.ended.note":   { fr: "Votre accès bêta a pris fin le {date}.", en: "Your beta access ended on {date}." },
  "sub.status.active":     { fr: "Actif", en: "Active" },
  "sub.status.inactive":   { fr: "Inactif", en: "Inactive" },
  "sub.badge.individual":  { fr: "Individuel", en: "Individual" },
  "sub.plan.individual":   { fr: "Plan Individuel", en: "Individual plan" },
  "sub.full":              { fr: "Accès complet", en: "Full access" },
  "sub.cancelled_until":   { fr: "Résilié : expire le {date}.", en: "Cancelled: expires on {date}." },
  "sub.renews":            { fr: "Renouvellement le {date}.", en: "Renews on {date}." },
  "sub.manage":            { fr: "Gérer mon abonnement", en: "Manage my subscription" },
  "sub.pending":           { fr: "Paiement en attente", en: "Payment pending" },
  "sub.failed":            { fr: "Paiement échoué", en: "Payment failed" },
  "sub.update_note":       { fr: "Mettez à jour votre moyen de paiement pour conserver l'accès.", en: "Update your payment method to keep your access." },
  "sub.update_btn":        { fr: "Mettre à jour le paiement", en: "Update payment" },
  "sub.badge.free":        { fr: "Gratuit", en: "Free" },
  "sub.none":              { fr: "Aucun abonnement", en: "No subscription" },
  "sub.none.desc":         { fr: "Passez au plan Individuel pour accéder au simulateur complet", en: "Switch to the Individual plan to access the full simulator" },
  "sub.ended":             { fr: "Votre abonnement a pris fin le {end}. Sans réabonnement, votre compte et vos données seront supprimés le {del}.",
                             en: "Your subscription ended on {end}. Unless you resubscribe, your account and your data will be deleted on {del}." },
  "sub.subscribe":         { fr: "S'abonner", en: "Subscribe" },
  "sub.redirect":          { fr: "Redirection…", en: "Redirecting…" },
  "sub.activating":        { fr: "Activation en cours…", en: "Activating…" },
  "sub.paid_wait":         { fr: "Paiement enregistré. L'activation peut prendre quelques instants : rechargez la page.",
                             en: "Payment recorded. Activation may take a few moments: reload the page." },
  "sub.pay_fail":          { fr: "Impossible d'ouvrir la page de paiement. Réessayez dans un instant.",
                             en: "Unable to open the payment page. Please try again in a moment." },

  // ---------------- libellés de champs (communs aux pages) ----------------
  "field.scene":         { fr: "Scène", en: "Scene" },
  "field.D":             { fr: "Diamètre de pupille", en: "Pupil diameter" },
  "field.I":             { fr: "iFoV", en: "iFoV" },
  "field.E":             { fr: "Obscuration centrale", en: "Central obscuration" },
  "field.T":             { fr: "Transmission optique", en: "Optical transmission" },
  "field.W":             { fr: "WFE RMS", en: "WFE RMS" },
  "field.PX":            { fr: "Largeur pixel", en: "Pixel pitch" },
  "field.NSUP":          { fr: "Nombre de supports", en: "Number of spider vanes" },
  "field.ESUP":          { fr: "Épaisseur des supports", en: "Spider vane thickness" },
  "field.R":             { fr: "Bruit de lecture", en: "Read noise" },
  "field.P":             { fr: "PRNU", en: "PRNU" },
  "field.K":             { fr: "Courant d'obscurité", en: "Dark current" },
  "field.FW":            { fr: "Full well", en: "Full well" },
  "field.QE":            { fr: "Rendement quantique", en: "Quantum efficiency" },
  "field.T_filter":      { fr: "Transmission du filtre", en: "Filter transmission" },
  "field.ADC":           { fr: "Résolution ADC", en: "ADC resolution" },
  "field.H":             { fr: "Altitude", en: "Altitude" },
  "field.S":             { fr: "Élévation solaire", en: "Sun elevation" },
  "field.TI":            { fr: "Temps d'intégration", en: "Integration time" },
  "field.TDI":           { fr: "Étages TDI", en: "TDI stages" },
  "field.wfe_case":      { fr: "Cas WFE", en: "WFE case" },
  "field.perfoCsv":      { fr: "Cas WFE (CSV Zernike)", en: "WFE case (Zernike CSV)" },
  "field.perfoCsvAlign": { fr: "Cadrage du cas WFE", en: "WFE case alignment" },
  "field.perfoCsvConvention": { fr: "Convention Zernike du cas WFE", en: "Zernike convention of the WFE case" },
  "field.qeSpectral":    { fr: "Courbe QE(λ)", en: "QE(λ) curve" },
  "field.pupilFree":     { fr: "Pupille libre", en: "Free pupil" },
  "field.spectral_curve": { fr: "courbe spectrale ({label})", en: "spectral curve ({label})" },

  // ---------------- messages renvoyés par le serveur de simulation ----------------
  "api.server_error":    { fr: "Erreur serveur ({status})", en: "Server error ({status})" },
  "api.auth":            { fr: "Authentification requise.", en: "Authentication required." },
  "api.token":           { fr: "Session expirée : reconnectez-vous.", en: "Session expired: please sign in again." },
  "api.sub_check":       { fr: "Impossible de vérifier l'abonnement. Réessayez dans un instant.", en: "Unable to verify the subscription. Please try again in a moment." },
  "api.sub_none":        { fr: "Aucun abonnement actif sur ce compte.", en: "No active subscription on this account." },
  "api.sub_inactive":    { fr: "Abonnement inactif : le simulateur complet nécessite un abonnement actif.", en: "Inactive subscription: the full simulator requires an active subscription." },
  "api.sub_expired":     { fr: "Abonnement ou période d'essai expiré.", en: "Subscription or trial period expired." },
  "api.rate_ip":         { fr: "Trop de simulations depuis cette adresse. Réessayez plus tard.", en: "Too many simulations from this address. Please try again later." },
  "api.rate_account":    { fr: "Trop de simulations depuis ce compte. Réessayez plus tard.", en: "Too many simulations from this account. Please try again later." },
  "api.rate_requests":   { fr: "Trop de requêtes depuis ce compte. Réessayez plus tard.", en: "Too many requests from this account. Please try again later." },
  "api.electronics":     { fr: "Électronique non renseignée : ouvrez l'instrument et complétez le bloc Électronique.", en: "Electronics not filled in: open the instrument and complete the Electronics block." },

  // ---------------- page Simulations (simulations.html) ----------------
  "common.back":         { fr: "← Retour", en: "← Back" },
  "common.previous":     { fr: "← Précédent", en: "← Previous" },
  "common.next":         { fr: "Suivant →", en: "Next →" },
  "common.colon":        { fr: " : ", en: ": " },
  "sim.doc_title":       { fr: "Nouvelle simulation | Nysa", en: "New simulation | Nysa" },
  "sim.eyebrow":         { fr: "Simulations", en: "Simulations" },
  "sim.h1":              { fr: "Nouvelle simulation", en: "New simulation" },
  "sim.sub":             { fr: "Configurez votre scène, votre instrument et vos conditions d'acquisition, puis lancez la simulation.",
                           en: "Set up your scene, your instrument and your acquisition conditions, then run the simulation." },
  "sim.steps.scene":     { fr: "Scène", en: "Scene" },
  "sim.steps.instrument":{ fr: "Instrument", en: "Instrument" },
  "sim.steps.conditions":{ fr: "Conditions d'acquisition", en: "Acquisition conditions" },
  "sim.steps.run":       { fr: "Lancement", en: "Run" },
  "sim.step1.title":     { fr: "1. Scène", en: "1. Scene" },
  "sim.step1.intro":     { fr: "Choisissez une image dans la bibliothèque de scènes.", en: "Choose an image from the scene library." },
  "sim.step2.title":     { fr: "2. Instrument", en: "2. Instrument" },
  "sim.step2.intro":     { fr: "Choisissez l'instrument à utiliser pour cette simulation.", en: "Choose the instrument to use for this simulation." },
  "sim.step3.title":     { fr: "3. Conditions d'acquisition", en: "3. Acquisition conditions" },
  "sim.step3.intro":     { fr: "Définissez le scénario d'acquisition de la scène.", en: "Define the acquisition scenario for the scene." },
  "sim.view_angle":      { fr: "Angle de visée", en: "Viewing angle" },
  "sim.wfe.simplified":  { fr: "Simplifié (RMS)", en: "Simplified (RMS)" },
  "sim.wfe.file_suffix": { fr: " (fichier)", en: " (file)" },
  "sim.wfe.need_convention": { fr: "Choisissez la convention Zernike de ce cas (Noll ou Fringe) dans l'instrument avant de lancer la simulation.", en: "Choose the Zernike convention of this case (Noll or Fringe) in the instrument before running the simulation." },
  "sim.wfe.bad_header": { fr: "Les colonnes Zernike de ce cas ne sont pas valides : attendu Z0 à Z36 (OSA) ou Z1 à Z37 (Noll, Fringe).", en: "The Zernike columns of this case are not valid: expected Z0 to Z36 (OSA) or Z1 to Z37 (Noll, Fringe)." },
  "sim.atm.summary":     { fr: "Atmosphère (paramètres avancés)", en: "Atmosphere (advanced settings)" },
  "sim.atm.profile":     { fr: "Profil atmosphérique", en: "Atmospheric profile" },
  "sim.atm.p.tropical":  { fr: "Tropical", en: "Tropical" },
  "sim.atm.p.mls":       { fr: "Latitudes moyennes, été", en: "Midlatitude summer" },
  "sim.atm.p.mlw":       { fr: "Latitudes moyennes, hiver", en: "Midlatitude winter" },
  "sim.atm.p.sas":       { fr: "Subarctique, été", en: "Subarctic summer" },
  "sim.atm.p.saw":       { fr: "Subarctique, hiver", en: "Subarctic winter" },
  "sim.atm.p.us62":      { fr: "US Standard 1962", en: "US Standard 1962" },
  "sim.atm.p.custom":    { fr: "Personnalisé", en: "Custom" },
  "sim.atm.aero_type":   { fr: "Type d'aérosols", en: "Aerosol type" },
  "sim.atm.a.continental": { fr: "Continental", en: "Continental" },
  "sim.atm.a.maritime":  { fr: "Maritime", en: "Maritime" },
  "sim.atm.a.urban":     { fr: "Urbain", en: "Urban" },
  "sim.atm.a.desert":    { fr: "Désertique", en: "Desert" },
  "sim.atm.water":       { fr: "Vapeur d'eau", en: "Water vapor" },
  "sim.atm.ozone":       { fr: "Ozone", en: "Ozone" },
  "sim.atm.aero_load":   { fr: "Charge en aérosols", en: "Aerosol load" },
  "sim.atm.l.visibility":{ fr: "Visibilité (km)", en: "Visibility (km)" },
  "sim.atm.l.aot":       { fr: "Épaisseur optique 550 nm", en: "Optical depth at 550 nm" },
  "sim.atm.value":       { fr: "Valeur", en: "Value" },
  "sim.atm.ph.water":    { fr: "0 à 10", en: "0 to 10" },
  "sim.atm.ph.ozone":    { fr: "0 à 1", en: "0 to 1" },
  "sim.atm.ph.vis":      { fr: "23 km (défaut)", en: "23 km (default)" },
  "sim.atm.ph.aot":      { fr: "ex. 0.2", en: "e.g. 0.2" },
  "sim.diag.aria":       { fr: "Géométrie d'acquisition", en: "Acquisition geometry" },
  "sim.diag.atmosphere": { fr: "ATMOSPHÈRE", en: "ATMOSPHERE" },
  "sim.diag.surface":    { fr: "SURFACE", en: "SURFACE" },
  "sim.diag.nadir":      { fr: "NADIR", en: "NADIR" },
  "sim.diag.target":     { fr: "CIBLE", en: "TARGET" },
  "sim.diag.sun_elev":   { fr: "ÉLÉVATION SOLAIRE", en: "SUN ELEVATION" },
  "sim.diag.altitude":   { fr: "ALTITUDE", en: "ALTITUDE" },
  "sim.diag.sun":        { fr: "SOLEIL", en: "SUN" },
  "sim.diag.illumination": { fr: "ÉCLAIREMENT", en: "ILLUMINATION" },
  "sim.diag.los":        { fr: "VISÉE / NADIR", en: "LINE OF SIGHT / NADIR" },
  "sim.inst.preview":    { fr: "Instrument (aperçu)", en: "Instrument (preview)" },
  "sim.inst.none":       { fr: "Aucun instrument enregistré.", en: "No instrument saved yet." },
  "sim.inst.to_complete":{ fr: "Instrument à compléter", en: "Instrument to complete" },
  "sim.inst.to_complete_short": { fr: "à compléter", en: "to complete" },
  "sim.inst.fields_one": { fr: "{n} champ à renseigner", en: "{n} field to fill in" },
  "sim.inst.fields_many":{ fr: "{n} champs à renseigner", en: "{n} fields to fill in" },
  "sim.sum.title":       { fr: "Résumé de la configuration", en: "Configuration summary" },
  "sim.sum.instrument":  { fr: "Instrument", en: "Instrument" },
  "sim.sum.conditions":  { fr: "Conditions", en: "Conditions" },
  "sim.sum.params":      { fr: "Résumé des paramètres", en: "Parameter summary" },
  "sim.sum.resolution":  { fr: "Résolution", en: "Resolution" },
  "sim.sum.wfe_line":    { fr: "Cas WFE : {name}", en: "WFE case: {name}" },
  "sim.btn.run":         { fr: "▶ Lancer la simulation", en: "▶ Run simulation" },
  "sim.btn.subscribe_to_run": { fr: "🔒 S'abonner pour lancer", en: "🔒 Subscribe to run" },
  "sim.btn.fix_payment": { fr: "🔒 Régulariser le paiement", en: "🔒 Fix payment" },
  "sim.stop":            { fr: "⏹ Interrompre", en: "⏹ Stop" },
  "sim.eta":             { fr: "Temps estimé restant :", en: "Estimated time remaining:" },
  "sim.eta.running":     { fr: "calcul en cours (peut prendre 1-2 minutes)", en: "computing (may take 1–2 minutes)" },
  "sim.eta.done":        { fr: "terminé", en: "done" },
  "sim.chain.save": { fr: "Sauvegarde", en: "Saving" },
  "sim.chain.cap.save": { fr: "enregistrement de l'image, des graphiques PSF, MTF et SNR et du TIFF 32 bits dans votre espace.", en: "storing the image, the PSF, MTF and SNR plots and the 32-bit TIFF in your workspace." },
  "sim.log.sent": { fr: "Entrées envoyées.", en: "Inputs sent." },
  "sim.log.received": { fr: "Résultats reçus.", en: "Results received." },
  "sim.log.live_done": { fr: "Simulation terminée", en: "Simulation complete" },
  "sim.chain.stepn": { fr: "Étape {n} / {total}", en: "Step {n} / {total}" },
  "sim.tip.head": { fr: "Votre simulation",
    en: "Your simulation" },
  "sim.tip.gsd": { fr: "À {H}, votre iFoV de {I} couvre {gsd} au sol : c'est la taille d'un pixel de votre image.",
    en: "At {H}, your iFoV of {I} covers {gsd} on the ground: that is the size of one pixel of your image." },
  "sim.tip.airy": { fr: "Avec une pupille de {D}, un point lumineux s'étale en une tache de diffraction de {airy} au sol à 550 nm, soit {npx} fois la taille d'un pixel.",
    en: "With a {D} pupil, a point of light spreads into a diffraction spot of {airy} on the ground at 550 nm, i.e. {npx} times the size of a pixel." },
  "sim.tip.obsc": { fr: "Votre obscuration centrale masque {pct} de la surface de la pupille : moins de lumière, et plus d'énergie dans les anneaux de la tache.",
    en: "Your central obscuration blocks {pct} of the pupil area: less light, and more energy in the rings of the spot." },
  "sim.tip.wfe": { fr: "Avec {W} RMS d'erreur de front d'onde, le rapport de Strehl vaut environ {strehl} à 550 nm : le pic de la tache garde {pct} de son intensité idéale.",
    en: "With {W} RMS of wavefront error, the Strehl ratio is about {strehl} at 550 nm: the peak of the spot keeps {pct} of its ideal intensity." },
  "sim.tip.wfe0": { fr: "Votre front d'onde est parfait (WFE nulle) : seule la diffraction par la pupille limite la netteté.",
    en: "Your wavefront is perfect (zero WFE): only diffraction by the pupil limits sharpness." },
  "sim.tip.tdi": { fr: "Avec {n} étages TDI, chaque point de la scène est intégré {n} fois : le signal est multiplié par {n} et le SNR photonique par √{n} ≈ {sq}.",
    en: "With {n} TDI stages, each point of the scene is integrated {n} times: the signal is multiplied by {n} and the photon SNR by √{n} ≈ {sq}." },
  "sim.tip.tdi1": { fr: "Sans TDI, chaque point de la scène n'est vu qu'une fois, pendant {TI} : c'est tout le temps de pose dont dispose le signal.",
    en: "Without TDI, each point of the scene is seen only once, for {TI}: that is all the exposure time the signal gets." },
  "sim.tip.sun": { fr: "Avec le soleil à {S} d'élévation, l'éclairement au sol vaut environ {pct} de celui d'un soleil au zénith.",
    en: "With the sun at {S} elevation, the ground irradiance is about {pct} of that of a sun at zenith." },
  "sim.done_in": { fr: "Simulation réalisée en {t}", en: "Simulation completed in {t}" },
  "sim.log.computed": { fr: "Calcul terminé en {t} s, image simulée reçue.", en: "Computation finished in {t} s, simulated image received." },
  "sim.log.metrics": { fr: "Extraction des métriques : {list}.", en: "Metrics extracted: {list}." },
  "sim.log.mtf": { fr: "MTF à Nyquist {list}", en: "MTF at Nyquist {list}" },
  "sim.log.snr": { fr: "SNR moyen {list}", en: "mean SNR {list}" },
  "sim.log.saving": { fr: "Enregistrement de l'image, des graphiques et du TIFF 32 bits…", en: "Storing the image, the plots and the 32-bit TIFF…" },
  "sim.log.saved": { fr: "Résultat enregistré dans votre espace.", en: "Result stored in your workspace." },
  "sim.save.open": { fr: "Ouvrir le résultat", en: "Open the result" },
  "sim.thumb.tag": { fr: "aperçu 1:1", en: "1:1 preview" },
  "sim.tab.ready2": { fr: "Image disponible", en: "Image available" },
  "sim.save.failed_tab": { fr: "Sauvegarde impossible", en: "Saving failed" },
  "sim.chain.scene": { fr: "Scène", en: "Scene" },
  "sim.chain.atmo": { fr: "Atmosphère", en: "Atmosphere" },
  "sim.chain.optics": { fr: "Optique", en: "Optics" },
  "sim.chain.detector": { fr: "Détecteur", en: "Detector" },
  "sim.chain.electronics": { fr: "Électronique", en: "Electronics" },
  "sim.chain.image": { fr: "Image", en: "Image" },
  "sim.chain.cap.scene": { fr: "luminance de la scène réelle et éclairement solaire.", en: "radiance of the real scene and solar illumination." },
  "sim.chain.cap.atmo": { fr: "transmission et lumière diffusée, selon le profil atmosphérique et les aérosols.", en: "transmission and scattered light, according to the atmospheric profile and aerosols." },
  "sim.chain.cap.optics": { fr: "diffraction par votre pupille, obstruction et front d'onde.", en: "diffraction by your pupil, obscuration and wavefront." },
  "sim.chain.cap.detector": { fr: "conversion en électrons, bruit de photons, PRNU et courant d'obscurité.", en: "conversion to electrons, photon noise, PRNU and dark current." },
  "sim.chain.cap.electronics": { fr: "bruit de lecture, gain, numérisation et sommation TDI.", en: "read noise, gain, digitisation and TDI summation." },
  "sim.chain.cap.image": { fr: "assemblage des bandes, puis MTF, PSF et SNR.", en: "band assembly, then MTF, PSF and SNR." },
  "sim.eta.min": { fr: "environ {n} min", en: "about {n} min" },
  "sim.eta.sec": { fr: "environ {n} s", en: "about {n} s" },
  "sim.eta.soon": { fr: "encore quelques secondes", en: "a few more seconds" },
  "sim.tab.done": { fr: "Simulation terminée", en: "Simulation complete" },
  "sim.pct.failed":      { fr: "échec", en: "failed" },
  "sim.status.running":  { fr: "Simulation en cours", en: "Simulation running" },
  "sim.status.done":     { fr: "Simulation terminée", en: "Simulation complete" },
  "sim.status.stopped":  { fr: "Simulation interrompue", en: "Simulation stopped" },
  "sim.status.failed":   { fr: "Échec de la simulation", en: "Simulation failed" },
  "sim.log.started":     { fr: "Simulation lancée.",
                           en: "Simulation started." },
  "sim.log.still":       { fr: "Calcul toujours en cours…", en: "Still computing…" },
  "sim.log.done":        { fr: "Simulation terminée.", en: "Simulation complete." },
  "sim.log.stopped":     { fr: "Simulation interrompue par l'utilisateur.",
                           en: "Simulation stopped by the user." },
  "sim.err.session":     { fr: "Session expirée : reconnectez-vous puis relancez la simulation.", en: "Session expired: sign in again, then rerun the simulation." },
  "sim.err.pupil_free":  { fr: "La pupille libre de cet instrument est absente ou illisible : ouvrez l'instrument pour la redéfinir.",
                             en: "The free pupil of this instrument is missing or unreadable: open the instrument to define it again." },
  "sim.save.saving":     { fr: "Sauvegarde du résultat…", en: "Saving the result…" },
  "sim.save.done":       { fr: "Résultat sauvegardé.", en: "Result saved." },
  "sim.save.view":       { fr: "📊 Voir les résultats", en: "📊 View results" },
  "sim.save.fail":       { fr: "Échec de la sauvegarde automatique : {msg}", en: "Automatic save failed: {msg}" },
  "sim.save.limit":      { fr: "Limite de résultats sauvegardés atteinte.", en: "You have reached the limit of saved results. Delete one to save this result." },
  "sim.save.retry":      { fr: "Réessayer la sauvegarde", en: "Retry saving" },

  // fenêtre et bandeau d'abonnement
  "paywall.eyebrow":       { fr: "Simulateur complet", en: "Full simulator" },
  "paywall.ready_eyebrow": { fr: "Votre simulation est prête", en: "Your simulation is ready" },
  "paywall.title":         { fr: "Voyez l'image que produit votre instrument", en: "See the image your instrument produces" },
  "paywall.title.pending": { fr: "Votre paiement n'a pas abouti", en: "Your payment did not go through" },
  "paywall.generic":       { fr: "Vos instruments et vos réglages sont prêts. L'abonnement lance la simulation et vous donne l'image, mesurée de bout en bout.",
                             en: "Your instruments and settings are ready. The subscription runs the simulation and gives you the image, measured end to end." },
  "paywall.pending":       { fr: "Votre abonnement est suspendu tant que le paiement n'est pas régularisé. Mettez à jour votre moyen de paiement pour relancer vos simulations.",
                             en: "Your subscription is suspended until the payment is settled. Update your payment method to run your simulations again." },
  "paywall.ready":         { fr: "{inst} sur la scène {scene} : tout est réglé, il ne reste qu'à lancer. L'abonnement vous donne l'image, mesurée de bout en bout.",
                             en: "{inst} on the {scene} scene: everything is set, all that remains is to run it. The subscription gives you the image, measured end to end." },
  "paywall.ready_alt":     { fr: "{inst} sur la scène {scene}, à {alt} km : tout est réglé, il ne reste qu'à lancer. L'abonnement vous donne l'image, mesurée de bout en bout.",
                             en: "{inst} on the {scene} scene, at {alt} km: everything is set, all that remains is to run it. The subscription gives you the image, measured end to end." },
  "paywall.li1":           { fr: "La chaîne physique complète, sur vos propres paramètres", en: "The full physical chain, on your own parameters" },
  "paywall.li2":           { fr: "Image simulée, MTF et SNR par bande", en: "Simulated image, MTF and SNR per band" },
  "paywall.li3":           { fr: "Jusqu'à 20 instruments et 20 résultats sauvegardés", en: "Up to 20 instruments and 20 saved results" },
  "paywall.later":         { fr: "Plus tard", en: "Later" },
  "paywall.continue":      { fr: "Continuer sans lancer de simulation", en: "Continue without running a simulation" },
  "paywall.banner":        { fr: "Vous pouvez préparer votre simulation ; l'abonnement permet de la lancer.", en: "You can prepare your simulation; a subscription lets you run it." },
  "paywall.banner.pending":{ fr: "Paiement en attente : vos simulations sont suspendues.", en: "Payment pending: your simulations are suspended." },

  // ---------------- blocs d'instrument et bandes (communs) ----------------
  "block.optics":        { fr: "Optique", en: "Optics" },
  "block.detector":      { fr: "Détecteur", en: "Detector" },
  "block.electronics":   { fr: "Électronique", en: "Electronics" },
  "band.RGB":            { fr: "RGB", en: "RGB" },
  "band.Rouge":          { fr: "Rouge", en: "Red" },
  "band.Vert":           { fr: "Vert", en: "Green" },
  "band.Bleu":           { fr: "Bleu", en: "Blue" },

  // ---------------- page Résultats (resultats.html) ----------------
  "res.doc_title":       { fr: "Résultats | Nysa", en: "Results | Nysa" },
  "res.eyebrow":         { fr: "Simulations", en: "Simulations" },
  "res.h1":              { fr: "Mes simulations", en: "My simulations" },
  "res.sub":             { fr: "Retrouvez vos simulations sauvegardées.", en: "Find your saved simulations." },
  "res.search.ph":       { fr: "Rechercher un résultat, un instrument…", en: "Search for a result, an instrument…" },
  "res.filter.all_scenes": { fr: "Toutes les scènes", en: "All scenes" },
  "res.filter.all_inst": { fr: "Tous les instruments", en: "All instruments" },
  "res.filter.clear":    { fr: "Effacer les filtres", en: "Clear filters" },
  "res.sort.date":       { fr: "Date", en: "Date" },
  "res.sort.mtf":        { fr: "MTF à Nyquist", en: "MTF at Nyquist" },
  "res.mtf.min":         { fr: "MTF à Nyquist, minimum", en: "MTF at Nyquist, minimum" },
  "res.mtf.max":         { fr: "MTF à Nyquist, maximum", en: "MTF at Nyquist, maximum" },
  "res.mtf.max_short":   { fr: "max", en: "max" },
  "res.mtf.polar_note":  { fr: "Pupille libre : la MTF à Nyquist dépend de la direction de la fréquence spatiale. Le minimum et le maximum sont relevés sur toutes les directions (0 à 180°) ; le graphe polaire les montre. La liste des résultats trie sur le minimum, le cas le plus défavorable.",
                            en: "Free pupil: the MTF at Nyquist depends on the direction of the spatial frequency. The minimum and maximum are taken over all directions (0 to 180°); the polar plot shows them. The results list sorts on the minimum, the worst case." },
  "res.in.pupil":        { fr: "Pupille", en: "Pupil" },
  "res.in.pupil_free_one":  { fr: "Libre ({n} forme)", en: "Free ({n} shape)" },
  "res.in.pupil_free_many": { fr: "Libre ({n} formes)", en: "Free ({n} shapes)" },
  "res.in.pupil_area":   { fr: "Surface de pupille", en: "Pupil area" },
  "res.sort.snr":        { fr: "SNR", en: "SNR" },
  "res.count_one":       { fr: "{n} résultat", en: "{n} result" },
  "res.count_many":      { fr: "{n} résultats", en: "{n} results" },
  "res.count_of":        { fr: "{shown} sur {total}", en: "{shown} of {total}" },
  "res.load_error":      { fr: "Erreur de chargement. Réessayez plus tard.", en: "Loading error. Please try again later." },
  "res.empty.a":         { fr: "Aucun résultat sauvegardé pour l'instant. ", en: "No saved result yet. " },
  "res.empty.link":      { fr: "Lancez une simulation", en: "Run a simulation" },
  "res.empty.b":         { fr: " pour en créer un.", en: " to create one." },
  "res.inst_gone":       { fr: "Instrument supprimé", en: "Instrument deleted" },
  "res.inputs_closed":   { fr: "Entrées ▾", en: "Inputs ▾" },
  "res.inputs_open":     { fr: "Entrées ▴", en: "Inputs ▴" },
  "res.open_full":       { fr: "Ouvrir le résultat complet", en: "Open the full result" },
  "res.prompt.name":     { fr: "Nom de la simulation :", en: "Simulation name:" },
  "res.confirm.delete":  { fr: "Supprimer définitivement ce résultat ({scene}) ? Cette action est irréversible.",
                           en: "Permanently delete this result ({scene})? This action cannot be undone." },
  // détail des entrées d'un résultat
  "res.in.gsd":          { fr: "Pas au sol", en: "GSD" },
  "res.in.simplified":   { fr: "simplifié", en: "simplified" },
  "res.in.supports":     { fr: "Supports", en: "Spider vanes" },
  "res.in.transmission": { fr: "Transmission", en: "Transmission" },
  "res.in.curve":        { fr: "courbe, {n} points", en: "curve, {n} points" },
  "res.in.dsnu_tref":    { fr: "Temps de réf. DSNU", en: "DSNU ref. time" },
  "res.in.mode":         { fr: "Mode", en: "Mode" },
  "res.in.mode.detailed":   { fr: "détaillé", en: "detailed" },
  "res.in.mode.datasheet":  { fr: "datasheet", en: "datasheet" },
  "res.in.mode.full_scale": { fr: "pleine échelle = full well", en: "full scale = full well" },
  "res.in.cvf":          { fr: "Facteur de conversion", en: "Conversion factor" },
  "res.in.pga":          { fr: "Gain PGA", en: "PGA gain" },
  "res.in.adc_range":    { fr: "Plage ADC", en: "ADC range" },
  "res.in.cwf":          { fr: "Gain global", en: "Overall gain" },
  "res.in.black":        { fr: "Niveau noir", en: "Black level" },
  "res.in.tdi_acc":      { fr: "Accumulateur TDI", en: "TDI accumulator" },
  // page d'un résultat
  "res.back":            { fr: "← Mes simulations", en: "← My simulations" },
  "res.title_default":   { fr: "Résultat", en: "Result" },
  "res.tab.image":       { fr: "Image", en: "Image" },
  "res.tab.mtf":         { fr: "Graphes MTF", en: "MTF plots" },
  "res.tab.snr":         { fr: "Graphes SNR", en: "SNR plots" },
  "res.tab.inputs":      { fr: "Entrées", en: "Inputs" },
  "res.img.source":      { fr: "Image source", en: "Source image" },
  "res.img.sim":         { fr: "Image simulée", en: "Simulated image" },
  "res.fullscreen":      { fr: "Plein écran", en: "Full screen" },
  "res.hint":            { fr: "Glissez sur l'image pour comparer", en: "Drag across the image to compare" },
  // ---- visionneuse au pixel près (11/12/2026) ----
  "res.v.mode.split": { fr: "Curseur", en: "Slider" },
  "res.v.mode.side": { fr: "Côte à côte", en: "Side by side" },
  "res.v.mode.sim": { fr: "Simulée seule", en: "Simulated only" },
  "res.v.tool.pan": { fr: "Déplacer (H)", en: "Pan (H)" },
  "res.v.tool.inspect": { fr: "Lire un pixel (I)", en: "Read a pixel (I)" },
  "res.v.tool.profile": { fr: "Profil (P)", en: "Profile (P)" },
  "res.v.tool.roi": { fr: "Zone d'intérêt (R)", en: "Region of interest (R)" },
  "res.v.tool.measure": { fr: "Mesure (D)", en: "Measure (D)" },
  "res.v.panel.key": { fr: "Raccourci : F", en: "Shortcut: F" },
  "res.v.panel.hide": { fr: "Masquer les réglages", en: "Hide settings" },
  "res.v.panel.show": { fr: "Afficher les réglages", en: "Show settings" },
  "res.v.fit": { fr: "Ajuster", en: "Fit" },
  "res.v.hover": { fr: "Survolez l'image pour lire les valeurs", en: "Hover over the image to read values" },
  "res.v.zoom": { fr: "zoom {z}", en: "zoom {z}" },
  "res.v.panel.measures": { fr: "Mesures", en: "Measurements" },
  "res.v.empty": { fr: "Choisissez un outil au-dessus de l'image : un clic lit un pixel, une ligne trace un profil ou une mesure, un rectangle donne les statistiques d'une zone.", en: "Pick a tool above the image: a click reads a pixel, a line draws a profile or a measurement, a rectangle gives the statistics of an area." },
  "res.v.nodn": { fr: "Valeurs DN indisponibles pour ce résultat : les valeurs sont celles de l'image affichée (0 à 255).", en: "DN values are not available for this result: values are those of the displayed image (0 to 255)." },
  "res.v.outside": { fr: "Hors de l'image.", en: "Outside the image." },
  "res.v.pixel": { fr: "Pixel {x}, {y}", en: "Pixel {x}, {y}" },
  "res.v.fill": { fr: "Part de la pleine échelle", en: "Share of full scale" },
  "res.v.ground": { fr: "Position au sol", en: "Ground position" },
  "res.v.length": { fr: "Longueur", en: "Length" },
  "res.v.ground_len": { fr: "Longueur au sol", en: "Ground length" },
  "res.v.angle": { fr: "Angle", en: "Angle" },
  "res.v.profile": { fr: "Profil sur {n} pixels", en: "Profile over {n} pixels" },
  "res.v.roi": { fr: "Zone de {w} × {h} pixels", en: "Area of {w} × {h} pixels" },
  "res.v.mean": { fr: "Moyenne", en: "Mean" },
  "res.v.std": { fr: "Écart-type", en: "Std. dev." },
  "res.v.roi_note": { fr: "SNR = moyenne / écart-type. Il n'a de sens que sur une zone uniforme (toit, route, eau).", en: "SNR = mean / standard deviation. It is only meaningful over a uniform area (roof, road, water)." },
  "res.bands":           { fr: "Bandes spectrales", en: "Spectral bands" },
  "res.display":         { fr: "Affichage", en: "Display" },
  "res.contrast":        { fr: "Contraste", en: "Contrast" },
  "res.render":          { fr: "Rendu de l'image", en: "Image rendering" },
  "res.render.none":     { fr: "Brut", en: "Raw" },
  "res.render.wb":       { fr: "Brut avec balance des blancs", en: "Raw with white balance" },
  "res.render.p2p98":    { fr: "Percentile p2/p98 (avec balance des blancs)", en: "Percentile p2/p98 (with white balance)" },
  "res.sat.hint":       { fr: "Disponible sur une bande séparée (Rouge, Vert ou Bleu) : sur le RGB, la saturation n'a pas de sens.", en: "Available on a single band (Red, Green or Blue): saturation is meaningless on the RGB composite." },
  "res.sat":             { fr: "Afficher les pixels saturés (magenta)", en: "Show saturated pixels (magenta)" },
  "res.whitepoint":      { fr: "Choisir un point blanc sur l'image", en: "Pick a white point on the image" },
  "res.reset":           { fr: "Réinitialiser l'affichage", en: "Reset display" },
  "res.note":            { fr: "Ces réglages n'affectent que l'affichage dans ce navigateur : le téléchargement fournit les valeurs de l'instrument (DN), au nombre de bits de son électronique, en pleine résolution. En RGB, trois formes au choix. « Brut » : les codes tels quels (un instrument 14 bits paraît sombre dans une visionneuse). « Brut avec balance des blancs » : les codes multipliés par un gain par canal, mesuré au point blanc (celui choisi, sinon celui de la scène). « Percentile » : la même balance des blancs, puis un étirement p2/p98 par canal, dans le même nombre de bits. Les gains et bornes sont inscrits dans le fichier. Sur une bande séparée, « Mis à l'échelle » multiplie les codes par un facteur unique pour que le pixel le plus brillant vaille 65535 (facteur indiqué dans le fichier), sans étirement de contraste.",
                           en: "These settings only affect the display in this browser: the download provides the instrument's values (DN), at the bit depth of its electronics, at full resolution. In RGB, three forms to choose from. \"Raw\": the codes as they are (a 14-bit instrument looks dark in an image viewer). \"Raw with white balance\": the codes multiplied by one gain per channel, measured at the white point (the one you chose, otherwise the scene's). \"Percentile\": the same white balance, then a p2/p98 stretch per channel, in the same bit depth. Gains and bounds are written in the file. On a single band, \"Scaled\" multiplies the codes by a single factor so that the brightest pixel equals 65535 (factor stored in the file), with no contrast stretch." },
  "res.download":        { fr: "Télécharger l'image", en: "Download image" },
  "res.download.prefix": { fr: "resultat_", en: "result_" },
  "res.download.rgb":    { fr: "Télécharger l'image RGB", en: "Download RGB image" },
  "res.download.band":   { fr: "Télécharger la bande {band}", en: "Download {band} band" },
  "res.dl.mode.scaled":  { fr: "Mis à l'échelle sur le maximum de l'image", en: "Scaled to the image maximum" },
  "res.dl.mode.wb":     { fr: "Brut avec balance des blancs", en: "Raw with white balance" },
  "res.dl.mode.pct":    { fr: "Percentile p2/p98 (avec balance des blancs)", en: "Percentile p2/p98 (with white balance)" },
  "res.dl.mode.raw":     { fr: "Valeurs brutes (DN)", en: "Raw values (DN)" },
  "res.dl.mode.raw16":   { fr: "Valeurs brutes (DN), remises à l'échelle sur 16 bits", en: "Raw values (DN), rescaled to 16 bits" },
  "res.dl.mode.tiff32":  { fr: "TIFF 32 bits (DN exacts)", en: "32-bit TIFF (exact DN)" },
  "res.download.rgb_dn":  { fr: "Télécharger l'image RGB ({bits} bits)", en: "Download RGB image ({bits} bits)" },
  "res.download.rgb_dn_tdi":  { fr: "Télécharger l'image RGB ({bits} bits : ADC {adc} bits × {tdi} étages TDI)", en: "Download RGB image ({bits} bits: {adc}-bit ADC × {tdi} TDI stages)" },
  "res.download.band_dn_tdi": { fr: "Télécharger la bande {band} ({bits} bits : ADC {adc} bits × {tdi} étages TDI)", en: "Download {band} band ({bits} bits: {adc}-bit ADC × {tdi} TDI stages)" },
  "res.download.band_dn": { fr: "Télécharger la bande {band} ({bits} bits)", en: "Download {band} band ({bits} bits)" },
  "res.ent.scene_label": { fr: "Scène :", en: "Scene:" },
  "res.ent.name_label":  { fr: "Nom :", en: "Name:" },
  "res.ent.no_config":   { fr: "Aucune configuration disponible.", en: "No configuration available." },
  "res.ent.no_cond":     { fr: "Aucune condition disponible.", en: "No conditions available." },
  "res.z.label":         { fr: "Mode d'aberration", en: "Aberration mode" },
  "res.z.none":          { fr: "Aucune", en: "None" },
  "res.z.defoc":         { fr: "Défocalisation", en: "Defocus" },
  "res.z.astig":         { fr: "Astigmatisme", en: "Astigmatism" },
  "res.z.coma":          { fr: "Coma", en: "Coma" },
  "res.z.spher":         { fr: "Aberration sphérique", en: "Spherical aberration" },
  "res.z.trefo":         { fr: "Trefoil", en: "Trefoil" },
  "res.notfound.a":      { fr: "Résultat introuvable. Vérifiez le lien, ou revenez depuis ", en: "Result not found. Check the link, or go back to " },
  "res.notfound.link":   { fr: "la liste des résultats", en: "the list of results" },
  "res.no_diag":         { fr: "Aucun diagnostic disponible pour ce résultat.", en: "No diagnostics available for this result." },
  "res.snr_mean":        { fr: "SNR moyen", en: "Mean SNR" },
  "res.satpct":          { fr: "Pixels saturés", en: "Saturated pixels" },
  "res.sat.fw":          { fr: "Saturations du puits", en: "Full well saturations" },
  "res.sat.adc":         { fr: "Saturations de l'ADC", en: "ADC saturations" },
  "res.sat.tdi":         { fr: "Saturations de l'accumulateur TDI", en: "TDI accumulator saturations" },
  "res.sat.nomask":      { fr: "Non disponible pour ce résultat (simulation lancée avant l'ajout de la carte de saturation). Relancez-la.", en: "Not available for this result (simulation run before the saturation map was added). Run it again." },
  "res.fill":            { fr: "Remplissage", en: "Well fill" },

  // mot de passe oublié (login.html)
  "login.legal.a":       { fr: "En créant un compte, vous acceptez les ", en: "By creating an account, you accept the " },
  "login.legal.terms":   { fr: "conditions générales", en: "general terms" },
  "login.legal.b":       { fr: " et la ", en: " and the " },
  "login.legal.privacy": { fr: "politique de confidentialité", en: "privacy policy" },
  "home.trust.link":     { fr: "Politique de confidentialité →", en: "Privacy policy →" },
  "login.forgot":        { fr: "Mot de passe oublié ?", en: "Forgot your password?" },
  "login.forgot.intro":  { fr: "Saisissez l'adresse e-mail de votre compte : nous vous envoyons un lien pour choisir un nouveau mot de passe.",
                           en: "Enter the email address of your account: we will send you a link to choose a new password." },
  "login.forgot.btn":    { fr: "Envoyer le lien", en: "Send the link" },
  "login.forgot.back":   { fr: "← Retour à la connexion", en: "← Back to sign in" },
  "login.forgot.sent":   { fr: "Si un compte existe avec cette adresse, un e-mail vient d'être envoyé. Pensez à regarder dans vos courriers indésirables.",
                           en: "If an account exists with this address, an email has just been sent. Remember to check your spam folder." },
  "login.forgot.rate":   { fr: "Trop de demandes. Réessayez dans quelques minutes.", en: "Too many requests. Please try again in a few minutes." },
  "login.reset.intro":   { fr: "Choisissez votre nouveau mot de passe.", en: "Choose your new password." },
  "login.reset.btn":     { fr: "Enregistrer le mot de passe", en: "Save password" },
  "login.reset.checking":{ fr: "Vérification du lien…", en: "Checking the link…" },
  "login.reset.expired": { fr: "Ce lien n'est plus valable. Demandez un nouvel e-mail ci-dessous.", en: "This link is no longer valid. Request a new email below." },
  "login.reset.done":    { fr: "Mot de passe mis à jour. Connexion…", en: "Password updated. Signing you in…" },
  "auth.err.same_password": { fr: "Le nouveau mot de passe doit être différent de l'ancien.", en: "The new password must be different from the old one." },

  // Mode invité (essai sans compte, 16/10/2026). « Gratuit pendant la bêta » (guest.tip et guest.invite.text) est à retirer à la fin de l'essai.
  "guest.name":          { fr: "Invité", en: "Guest" },
  "guest.create":        { fr: "Créer un compte", en: "Create an account" },
  "guest.tip":           { fr: "Créez un compte pour y accéder", en: "Create an account to access this" },
  "guest.invite.title":  { fr: "Créez votre compte gratuit", en: "Create your free account" },
  "guest.invite.text":   { fr: "Avec un compte, vous créez vos propres instruments, lancez vos simulations et retrouvez vos résultats.", en: "With an account, you create your own instruments, run your simulations and keep your results." },
  "guest.invite.later":  { fr: "Plus tard", en: "Later" },
  "guest.invite.go":     { fr: "Créer un compte gratuit", en: "Create a free account" },
  "guest.settings.note": { fr: "Vous essayez Nysa en tant qu'invité. Créez un compte pour enregistrer vos instruments et vos résultats.", en: "You are trying Nysa as a guest. Create an account to save your instruments and results." },
  "guest.sim.note":      { fr: "En mode invité, seule la scène se choisit : les conditions d'acquisition sont figées. Créez un compte pour les modifier.", en: "In guest mode, only the scene can be chosen: the acquisition conditions are fixed. Create an account to change them." },
  "guest.settings.lang": { fr: "Langue de l'interface.", en: "Language of the interface." },

  "nav.menu":            { fr: "Menu", en: "Menu" },
  "nav.menu.close":      { fr: "Fermer le menu", en: "Close menu" },

  // encadré Confidentialité et souveraineté (espace personnel)
  "home.privacy":        { fr: "Confidentialité", en: "Privacy" },
  "home.trust.h2a":      { fr: "Vos instruments et résultats restent", en: "Your instruments and results remain" },
  "home.trust.h2b":      { fr: "les vôtres", en: "yours" },
  "home.trust.li1":      { fr: "Visibles de vous seul, jamais partagés ni réutilisés.", en: "Visible only to you, never shared or reused." },
  "home.trust.li4":      { fr: "Nysa ne les consulte pas sans votre autorisation préalable.", en: "Nysa does not look at them without your prior authorization." },
  "home.trust.li2":      { fr: "Simulations calculées et données stockées en France.", en: "Simulations computed and data stored in France." },
  "home.trust.li3":      { fr: "Aucun traceur, aucune publicité, aucune mesure d'audience.", en: "No tracker, no advertising, no audience measurement." },
  "sim.inst.example":    { fr: "Exemple", en: "Example" },

  // fenêtre « quitter la page pendant un calcul » (simulations.html)
  "sim.leave.title":        { fr: "Simulation en cours", en: "Simulation in progress" },
  "sim.leave.text":         { fr: "Si vous quittez cette page, la simulation sera perdue. Vous pouvez aussi ouvrir « {page} » dans un nouvel onglet : la simulation continuera ici.",
                              en: "If you leave this page, the simulation will be lost. You can also open “{page}” in a new tab: the simulation will keep running here." },
  "sim.leave.title_saving": { fr: "Sauvegarde en cours", en: "Saving in progress" },
  "sim.leave.text_saving":  { fr: "Le résultat est en cours de sauvegarde. Si vous quittez cette page maintenant, il sera perdu. Vous pouvez aussi ouvrir « {page} » dans un nouvel onglet : la sauvegarde se terminera ici.",
                              en: "The result is being saved. If you leave this page now, it will be lost. You can also open “{page}” in a new tab: the saving will finish here." },
  "sim.leave.newtab":       { fr: "Ouvrir dans un nouvel onglet", en: "Open in a new tab" },
  "sim.leave.go":           { fr: "Quitter et perdre la simulation", en: "Leave and lose the simulation" },
  "sim.leave.go_saving":    { fr: "Quitter et perdre le résultat", en: "Leave and lose the result" },
  "sim.leave.stay":         { fr: "Rester ici", en: "Stay here" },
  "sim.leave.this_page":    { fr: "cette page", en: "this page" },
  "sim.leave.prev":         { fr: "Une simulation est en cours : revenir en arrière l'interrompra et la fera perdre. Continuer ?",
                              en: "A simulation is in progress: going back will interrupt it and you will lose it. Continue?" },
  "sim.leave.signout":      { fr: "Une simulation est en cours : vous déconnecter la fera perdre. Continuer ?",
                              en: "A simulation is in progress: signing out will lose it. Continue?" },

  // bornes des conditions d'acquisition (simulations.html)
  "sim.val.required":    { fr: "Valeur requise.", en: "Value required." },
  "sim.val.min_fmc":     { fr: "Au moins {min} µs (FMC = 1).", en: "At least {min} µs (FMC = 1)." },
  "sim.val.min":         { fr: "Au moins {min} µs.", en: "At least {min} µs." },
  "sim.val.max":         { fr: "Au plus {max} µs.", en: "At most {max} µs." },
  "sim.val.ti_unreachable": { fr: "Pour cet instrument à cette altitude, le temps minimal (FMC = 1) est de {min} µs, au-dessus de la limite de {max} µs.",
                              en: "For this instrument at this altitude, the minimum time (FMC = 1) is {min} µs, above the {max} µs limit." },
  // administration (simulations.html, resultats.html) : visibles du seul compte administrateur
  "api.admin_only":      { fr: "Accès réservé à l'administrateur.", en: "Access reserved for the administrator." },
  "sim.admin.title":     { fr: "Administration", en: "Administration" },
  "sim.admin.note":      { fr: "Réservé à l'administrateur. Un fichier JSON chargé remplace l'instrument et les conditions : il est fusionné sur le modèle du serveur, sans contrôle de plausibilité. L'instrument choisi à l'étape 2 sert seulement à rattacher le résultat.",
                           en: "Administrator only. A loaded JSON file replaces the instrument and the conditions: it is merged onto the server template, without plausibility checks. The instrument chosen in step 2 only serves to attach the result." },
  "sim.admin.json":      { fr: "Paramètres (JSON)", en: "Parameters (JSON)" },
  "sim.admin.csv":       { fr: "WFE Zernike (CSV)", en: "Zernike WFE (CSV)" },
  "sim.admin.state":     { fr: "Mode admin actif : {name}", en: "Admin mode on: {name}" },
  "sim.admin.err_json":  { fr: "JSON invalide : {msg}", en: "Invalid JSON: {msg}" },
  "sim.admin.err_obj":   { fr: "Le JSON doit être un objet de paramètres.", en: "The JSON must be a parameters object." },
  "sim.admin.err_size":  { fr: "Fichier trop volumineux (maximum {max}).", en: "File too large (maximum {max})." },
  "sim.admin.clear":     { fr: "Retirer", en: "Remove" },
  "sim.admin.srv_logs":  { fr: "Journaux du serveur", en: "Server logs" },
  // signalement d'un résultat (resultats.html)
  // export / import d'un résultat
  "res.export.btn":       { fr: "Exporter", en: "Export" },
  "res.export.busy":      { fr: "Export…", en: "Exporting…" },
  "res.export.fail":      { fr: "L'export a échoué : {msg}", en: "Export failed: {msg}" },
  "res.import.btn":       { fr: "Importer un résultat", en: "Import a result" },
  "res.import.busy":      { fr: "Import en cours…", en: "Importing…" },
  "res.import.done":      { fr: "Résultat importé.", en: "Result imported." },
  "res.import.err_format":{ fr: "Ce fichier n'est pas un résultat Nysa exporté.", en: "This file is not an exported Nysa result." },
  "res.import.err_big":   { fr: "Ce fichier est trop volumineux (80 Mo maximum).", en: "This file is too large (80 MB maximum)." },
  "res.import.fail":      { fr: "L'import a échoué : {msg}", en: "Import failed: {msg}" },
  "res.report.btn":       { fr: "Signaler un problème", en: "Report a problem" },
  "res.report.title":     { fr: "Signaler un problème avec ce résultat", en: "Report a problem with this result" },
  "res.report.intro":     { fr: "Décrivez ce que vous attendiez et ce que vous observez. Une copie de ce résultat sera transmise à Nysa, et vous pourrez la retirer à tout moment.",
                            en: "Describe what you expected and what you see. A copy of this result will be sent to Nysa, and you can withdraw it at any time." },
  "res.report.msg_label": { fr: "Que s'est-il passé ?", en: "What happened?" },
  "res.report.msg_ph":    { fr: "Par exemple : la MTF me paraît trop haute pour cette ouverture, ou l'image est noire.", en: "For example: the MTF looks too high for this aperture, or the image is black." },
  "res.report.consent":   { fr: "J'autorise Nysa à consulter les données de ce résultat (paramètres de l'instrument, conditions de simulation, images et journaux de calcul), uniquement pour analyser le problème décrit ci-dessus. Ces données sont copiées à part et supprimées une fois le problème traité. Nysa pourra me répondre à l'adresse de mon compte, et je peux demander la suppression de ces données à tout moment à contact@nysa-imaging.com.",
                            en: "I authorize Nysa to access the data of this result (instrument parameters, simulation conditions, images and computation logs), only to analyze the problem described above. This data is copied separately and deleted once the problem is handled. Nysa may reply to my account address, and I can ask for this data to be deleted at any time at contact@nysa-imaging.com." },
  "res.report.send":      { fr: "Envoyer le signalement", en: "Send report" },
  "res.report.cancel":    { fr: "Annuler", en: "Cancel" },
  "res.report.sending":   { fr: "Envoi en cours…", en: "Sending…" },
  "res.report.err_short": { fr: "Décrivez le problème en quelques mots (10 caractères au minimum).", en: "Describe the problem in a few words (at least 10 characters)." },
  "res.report.err_send":  { fr: "L'envoi a échoué : {msg}", en: "Sending failed: {msg}" },
  "res.report.done_title":{ fr: "Merci, c'est envoyé", en: "Thank you, it was sent" },
  "res.report.done_text": { fr: "Nysa a reçu une copie de ce résultat et pourra vous répondre à l'adresse de votre compte. Vous pouvez retirer ce signalement à tout moment.",
                            en: "Nysa received a copy of this result and can reply to your account address. You can withdraw this report at any time." },
  "res.report.withdraw":  { fr: "Retirer ce signalement", en: "Withdraw this report" },
  "res.report.withdrawn": { fr: "Signalement retiré : la copie a été supprimée.", en: "Report withdrawn: the copy has been deleted." },
  "res.report.close":     { fr: "Fermer", en: "Close" },
  "res.tab.logs":        { fr: "Logs", en: "Logs" },
  "res.logs.title":      { fr: "Journaux du calcul", en: "Computation logs" },
  "res.logs.copy":       { fr: "Copier les journaux", en: "Copy logs" },
  "res.logs.copied":     { fr: "Copié", en: "Copied" },
  "res.logs.empty":      { fr: "Aucun journal enregistré pour ce résultat.", en: "No log saved for this result." },
  "res.logs.inputs":     { fr: "Entrées admin de ce calcul", en: "Admin inputs of this run" },
  "sim.help.ti.title":   { fr: "Temps d'intégration", en: "Integration time" },
  "sim.help.ti.text":    { fr: "Minimum {min} µs (FMC = 1).\nCe minimum dépend de l'iFoV de l'instrument et de l'altitude : avec un iFoV de {ifov} µrad à {alt} km, l'image met {min} µs à parcourir un pixel.\nMaximum {max} µs.",
                           en: "Minimum {min} µs (FMC = 1).\nThis minimum depends on the instrument iFoV and the altitude: with an iFoV of {ifov} µrad at {alt} km, the image takes {min} µs to travel one pixel.\nMaximum {max} µs." },
  "sim.help.ti.text_nofmc": { fr: "Minimum {min} µs.\nMaximum {max} µs.", en: "Minimum {min} µs.\nMaximum {max} µs." },
  "sim.val.between":     { fr: "Entre {min} et {max}{unit}.", en: "Between {min} and {max}{unit}." },
  "sim.val.int_between": { fr: "Nombre entier entre {min} et {max}.", en: "Whole number between {min} and {max}." },
  "sim.tdi.hint":        { fr: "1 = sans TDI", en: "1 = no TDI" },

  // FMC et bulles d'aide de la page Simulations
  "sim.fmc.toggle": { fr: "Afficher ou masquer le détail", en: "Show or hide details" },
  "sim.fmc.label":       { fr: "FMC (Forward Motion Compensation)", en: "FMC (Forward Motion Compensation)" },
  "sim.fmc.swept":       { fr: "Distance balayée pendant l'intégration : {px} px, ramenée à 1 px par la FMC.", en: "Distance scanned during integration: {px} px, brought back to 1 px by the FMC." },
  "sim.fmc.detail":      { fr: "Vitesse au sol {vg} km/s · Pas au sol {gsd} m", en: "Ground speed {vg} km/s · GSD {gsd} m" },
  "sim.fmc.unavailable": { fr: "Choisissez un instrument et des conditions valides pour afficher la FMC.", en: "Choose an instrument and valid conditions to display the FMC." },
  "sim.help.tdi.title":  { fr: "TDI, intégration à retard temporel", en: "TDI, time delay integration" },
  "sim.help.tdi.text":   { fr: "Le détecteur lit la même ligne de la scène plusieurs fois, au fil du défilement de l'image, et additionne ces lectures : le signal augmente. Ce champ est le nombre d'étages lus et additionnés.\n1 = pas de TDI (un seul étage).",
                           en: "The detector reads the same line of the scene several times as the image moves across it, and sums these readouts: the signal increases. This field is the number of stages read and summed.\n1 = no TDI (a single stage)." },
  "sim.help.fmc.title":  { fr: "FMC, Forward Motion Compensation", en: "FMC, Forward Motion Compensation" },
  "sim.help.fmc.text":   { fr: "Pendant le temps d'intégration, le satellite avance et la scène défile sur le détecteur de plusieurs pixels. Pour ramener ce défilement à 1 pixel, un facteur de FMC (Forward Motion Compensation) est appliqué : c'est la valeur affichée.\nFMC = 1 : aucune compensation nécessaire.\nCalcul pour une orbite circulaire, visée au nadir. Valeur indicative : le simulateur ne modélise pas encore le filé.",
                           en: "During the integration time, the satellite moves forward and the scene scrolls across the detector by several pixels. To bring this motion back to 1 pixel, a FMC factor (Forward Motion Compensation) is applied: this is the value displayed.\nFMC = 1: no compensation needed.\nComputed for a circular orbit, nadir viewing. Indicative value: the simulator does not model smear yet." },

  // ---------------- page de connexion (login.html) ----------------
  "login.doc_title":     { fr: "Connexion | Nysa", en: "Sign in | Nysa" },
  "login.h1":            { fr: "Accès au simulateur complet", en: "Access the full simulator" },
  "login.sub":           { fr: "Connectez-vous ou créez un compte pour accéder à vos instruments et résultats.",
                           en: "Sign in or create an account to access your instruments and results." },
  "login.tab.login":     { fr: "Se connecter", en: "Sign in" },
  "login.tab.signup":    { fr: "Créer un compte", en: "Create account" },
  "login.email":         { fr: "E-mail", en: "Email" },
  "login.password":      { fr: "Mot de passe", en: "Password" },
  "login.password2":     { fr: "Confirmer le mot de passe", en: "Confirm password" },
  "login.btn.login":     { fr: "Se connecter", en: "Sign in" },
  "login.btn.signup":    { fr: "Créer mon compte", en: "Create my account" },
  "login.msg.other_device": { fr: "Vous avez été déconnecté car ce compte a été utilisé sur un autre appareil. Une seule connexion à la fois est autorisée.",
                              en: "You were signed out because this account was used on another device. Only one session at a time is allowed." },
  "login.msg.deleted":   { fr: "Votre compte et vos données ont été supprimés.",
                           en: "Your account and your data have been deleted." },
  "login.msg.mismatch":  { fr: "Les deux mots de passe ne sont pas identiques.",
                           en: "The two passwords do not match." },
  "login.msg.created":   { fr: "Compte créé. Vérifiez votre boîte mail pour confirmer votre adresse avant de vous connecter.",
                           en: "Account created. Check your inbox to confirm your address before signing in." }
};

// ============================================================================
// Textes repérés par leur version française.
//
// Pour les pages très denses (création d'instrument), le texte français sert
// lui-même de repère : à gauche le français tel qu'il est écrit dans la page,
// à droite sa traduction. Dans une page : tx("texte français") ou l'attribut
// data-tx sur un élément. Les {mots} entre accolades sont remplacés par une
// valeur et doivent être repris tels quels dans la traduction.
// Pour corriger une traduction : modifier la partie droite uniquement.
// ============================================================================
var I18N_TEXT = {
  // ---- création d'instrument : cadre de la page ----
  "Créer un instrument | Nysa": "Create an instrument | Nysa",
  "← Mes objets": "← My instruments",
  "Configuration de l'instrument": "Instrument configuration",
  "Configuration": "Configuration",
  "Nom de l'instrument": "Instrument name",
  "Mon instrument": "My instrument",
  "Type": "Type",
  "Charger une configuration": "Load a configuration",
  "Exporter la configuration": "Export configuration",
  "Aide": "Help",
  "Suivant : {label}": "Next: {label}",
  "Réinitialiser ce bloc": "Reset this block",
  "Enregistrer l'instrument": "Save instrument",
  "Paramètres avancés": "Advanced settings",
  "Vue de face": "Front view",
  "Vue de côté": "Side view",
  "Courbe de transfert": "Transfer curve",

  // ---- blocs ----
  "Instrument": "Instrument",
  "Optique": "Optics",
  "Détecteur": "Detector",
  "Électronique": "Electronics",
  "Performance WFE": "WFE performance",

  // ---- libellés des champs ----
  "iFoV": "iFoV",
  "Diamètre de pupille": "Pupil diameter",
  "Obscuration centrale": "Central obscuration",
  "Nombre de supports": "Number of spider vanes",
  "Épaisseur des supports": "Spider vane thickness",
  "Transmission optique": "Optical transmission",
  "Type de détecteur": "Detector type",
  "Largeur pixel": "Pixel pitch",
  "Rendement quantique": "Quantum efficiency",
  "Transmission du filtre": "Filter transmission",
  "PRNU": "PRNU",
  "Courant d'obscurité": "Dark current",
  "DSNU (EMVA 1288)": "DSNU (EMVA 1288)",
  "Temps de référence DSNU": "DSNU reference time",
  "Résolution ADC": "ADC resolution",
  "Full well": "Full well",
  "Bruit de lecture": "Read noise",
  "Mode de saisie de l'électronique": "Electronics input mode",
  "Choisir…": "Choose…",
  "Détaillé (facteur de conversion + plage ADC)": "Detailed (conversion factor + ADC range)",
  "Datasheet (gain global en DN/e⁻)": "Datasheet (overall gain in DN/e⁻)",
  "Pleine échelle ADC = full well": "ADC full scale = full well",
  "Facteur de conversion": "Conversion factor",
  "Gain de l'amplificateur (PGA)": "Amplifier gain (PGA)",
  "Plage d'entrée de l'ADC": "ADC input range",
  "Gain global": "Overall gain",
  "Niveau noir": "Black level",
  "Accumulateur TDI": "TDI accumulator",
  "WFE RMS": "WFE RMS",

  // ---- textes indicatifs et unités ----
  "obligatoire": "required",
  "0 (défaut)": "0 (default)",
  "1 (défaut)": "1 (default)",
  "sans perte (défaut)": "lossless (default)",
  "0 à 1": "0 to 1",

  // ---- bulles d'aide ----
  "Angle sous lequel un pixel voit la scène : pas pixel divisé par la focale. Exemple : 5 µm / 2.5 m = 2 µrad.":
    "Angle under which one pixel sees the scene: pixel pitch divided by focal length. Example: 5 µm / 2.5 m = 2 µrad.",
  "Diamètre utile du miroir primaire dans le cas d'un télescope de type Cassegrain, Ritchey-Chrétien ou Korsch. Il fixe la limite de diffraction et le flux collecté, proportionnel à son carré.":
    "Clear diameter of the primary mirror for a Cassegrain, Ritchey-Chrétien or Korsch telescope. It sets the diffraction limit and the collected flux, which scales with its square.",
  "Diamètre de l'ombre du miroir secondaire, baffle compris, en mètres et non en ratio. Laisser vide pour un télescope sans obstruction.":
    "Diameter of the shadow cast by the secondary mirror, baffle included, in meters and not as a ratio. Leave empty for an unobstructed telescope.",
  "Nombre de bras qui tiennent le miroir secondaire.":
    "Number of vanes holding the secondary mirror.",
  "Largeur d'un bras vue de face. Obligatoire dès qu'un nombre de supports est saisi.":
    "Width of one vane seen from the front. Required as soon as a number of vanes is entered.",
  "Produit des réflectivités et transmissions de tous les éléments optiques. Exemple : quatre miroirs à 0,95 donnent 0,81. Ne pas y inclure le filtre de bande ni le rendement du détecteur.":
    "Product of the reflectivities and transmissions of all optical elements. Example: four mirrors at 0.95 give 0.81. Do not include the band filter or the detector efficiency.",
  "Pas entre deux pixels voisins, ligne « pixel pitch » ou « pixel size » des datasheets.":
    "Distance between two neighboring pixels, the “pixel pitch” or “pixel size” line in datasheets.",
  "Probabilité qu'un photon arrivant sur le pixel donne un électron. Saisir 0,65 pour 65 %.":
    "Probability that a photon reaching the pixel produces an electron. Enter 0.65 for 65%.",
  "Transmission du filtre de bande (filtre spectral ou mosaïque de filtres devant le détecteur). Saisir 1 en l'absence de filtre, ou si elle est déjà comptée dans le rendement quantique.":
    "Transmission of the band filter (spectral filter or filter mosaic in front of the detector). Enter 1 if there is no filter, or if it is already counted in the quantum efficiency.",
  "Dispersion de la réponse d'un pixel à l'autre, en % RMS. Une valeur crête à crête est plusieurs fois plus grande et ne doit pas être saisie telle quelle.":
    "Pixel-to-pixel response variation, in % RMS. A peak-to-peak value is several times larger and must not be entered as is.",
  "Électrons générés sans lumière, par pixel et par seconde, à la température de fonctionnement. Depuis des nA/cm² : multiplier par la surface du pixel et diviser par la charge de l'électron.":
    "Electrons generated without light, per pixel and per second, at operating temperature. From nA/cm²: multiply by the pixel area and divide by the electron charge.",
  "Dispersion du signal d'obscurité d'un pixel à l'autre, en électrons RMS, mesurée selon l'EMVA 1288. Laisser 0 si la datasheet ne la donne pas.":
    "Pixel-to-pixel variation of the dark signal, in electrons RMS, measured per EMVA 1288. Leave 0 if the datasheet does not give it.",
  "Temps d'exposition utilisé pour mesurer la DSNU. Obligatoire dès que la DSNU est non nulle : sans lui, la valeur ne peut pas être ramenée au temps d'intégration.":
    "Exposure time used to measure the DSNU. Required as soon as the DSNU is non-zero: without it, the value cannot be scaled to the integration time.",
  "Nombre de bits du convertisseur, donc 2^bits codes (4 096 pour 12 bits). Profondeur d'une lecture, avant sommation des étages TDI.":
    "Number of bits of the converter, hence 2^bits codes (4,096 for 12 bits). Depth of a single readout, before the TDI stages are summed.",
  "Charge maximale d'un pixel, ligne « full well capacity » ou « saturation capacity ». Capacité d'un étage, pas la capacité cumulée après TDI.":
    "Maximum charge of a pixel, the “full well capacity” or “saturation capacity” line. Capacity of one stage, not the cumulative capacity after TDI.",
  "Bruit ajouté à chaque lecture, en électrons RMS. Avec un TDI numérique il s'ajoute à chaque étage.":
    "Noise added at each readout, in electrons RMS. With digital TDI it is added at each stage.",
  "À choisir selon ce que donne la datasheet. Sans aucune donnée électronique, « Pleine échelle ADC = full well » suppose l'ADC réglé pour que sa pleine échelle corresponde au puits plein : seuls le full well et le nombre de bits comptent.":
    "Choose according to what the datasheet provides. With no electronics data at all, “ADC full scale = full well” assumes the ADC is set so that its full scale matches the full well: only the full well and the number of bits matter.",
  "Tension produite par électron, ligne « conversion gain » des datasheets. Ne pas saisir l'inverse (e⁻/V).":
    "Voltage produced per electron, the “conversion gain” line in datasheets. Do not enter the inverse (e⁻/V).",
  "Gain en tension appliqué avant l'ADC. Laisser 1 en l'absence d'amplificateur programmable.":
    "Voltage gain applied before the ADC. Leave 1 if there is no programmable amplifier.",
  "Tension convertie par l'ADC, de 0 à cette valeur. Vérification : full well × facteur de conversion × gain doit être proche de cette plage ; au-delà, l'ADC sature avant le puits.":
    "Voltage converted by the ADC, from 0 to this value. Check: full well × conversion factor × gain should be close to this range; beyond it, the ADC saturates before the well.",
  "Nombre de DN par électron. Si la datasheet donne des e⁻/DN, saisir l'inverse.":
    "Number of DN per electron. If the datasheet gives e⁻/DN, enter the inverse.",
  "Offset électronique ajouté à chaque étage, distinct du courant d'obscurité. Doit rester inférieur à 2^bits − 1.":
    "Electronic offset added at each stage, distinct from dark current. Must remain below 2^bits − 1.",
  "Profondeur du registre qui somme les étages, 32 bits au plus. Vide : dimensionné pour ne jamais saturer, dans la limite de 32 bits. Sinon au moins égal à la résolution ADC.":
    "Depth of the register that sums the stages, 32 bits at most. Empty: sized so that it never saturates, within the 32-bit limit. Otherwise at least equal to the ADC resolution.",
  "Écart RMS entre le front d'onde réel et le front d'onde parfait, en nanomètres. Repère : λ/14, soit environ 39 nm à 550 nm, pour une optique limitée par la diffraction.":
    "RMS deviation between the actual wavefront and the perfect one, in nanometers. Rule of thumb: λ/14, about 39 nm at 550 nm, for diffraction-limited optics.",

  // ---- contrôles de saisie ----
  "Obligatoire dès qu'un nombre de supports est saisi.": "Required as soon as a number of vanes is entered.",
  "Nombre attendu.": "A number is expected.",
  "Fraction attendue, entre {min} et {max} (0.62 pour 62 %).": "A fraction is expected, between {min} and {max} (0.62 for 62%).",
  "Valeur strictement positive attendue.": "A strictly positive value is expected.",
  "L'obscuration doit rester inférieure au diamètre de pupille.": "The obscuration must remain smaller than the pupil diameter.",
  "16 bits au plus.": "16 bits at most.",
  "32 bits au plus.": "32 bits at most.",
  "Doit rester inférieur à 2^bits − 1.": "Must remain below 2^bits − 1.",
  "Au moins égal à la résolution ADC.": "At least equal to the ADC resolution.",
  "Valeur inhabituelle : obscuration supérieure à la moitié du diamètre.": "Unusual value: obscuration larger than half the diameter.",
  "Valeur inhabituelle : en général entre {lo} et {hi}{u}.": "Unusual value: usually between {lo} and {hi}{u}.",
  "Valeur inhabituelle : en général jusqu'à {hi}{u}.": "Unusual value: usually up to {hi}{u}.",
  "Disponible avec une obscuration centrale.": "Available with a central obscuration.",
  "À {km} km d'altitude : pas au sol de {gsd} m.": "At {km} km altitude: GSD of {gsd} m.",
  "Focale équivalente": "Equivalent focal length",
  "ouverture": "aperture",

  // ---- courbes spectrales ----
  "Valeur constante": "Constant value",
  "Courbe": "Curve",
  "Courbe à saisir dans la section sous le schéma.": "Enter the curve in the section below the diagram.",
  "Courbe spectrale du rendement": "Quantum efficiency spectral curve",
  "Courbe spectrale de la transmission": "Transmission spectral curve",
  "Points de la courbe": "Curve points",
  "+ Ajouter un point": "+ Add a point",
  "Supprimer ce point": "Delete this point",
  "Aucun point défini.": "No point defined.",
  "Un point par longueur d'onde, transmission en fraction (0-1, pas en %). La courbe doit couvrir les bandes : en dehors, la valeur du point le plus proche est gardée.":
    "One point per wavelength, transmission as a fraction (0-1, not in %). The curve must cover the bands: outside it, the value of the nearest point is kept.",
  "Un point par longueur d'onde, QE en fraction (0-1, pas en %).": "One point per wavelength, QE as a fraction (0-1, not in %).",
  "Au moins 2 points valides pour afficher la courbe.": "At least 2 valid points to display the curve.",
  "Longueur d'onde déjà saisie : la ligne en double est ignorée.": "Wavelength already entered: the duplicate row is ignored.",
  "Valeur hors de 0 à 1 : ce point est ignoré.": "Value outside 0 to 1: this point is ignored.",
  "Longueur d'onde inhabituelle : en général entre {a} et {b} nm (vérifier l'unité).": "Unusual wavelength: usually between {a} and {b} nm (check the unit).",
  "courbe spectrale ({label}) : valeur hors de 0 à 1": "spectral curve ({label}): value outside 0 to 1",
  "courbe spectrale ({label}) : longueur d'onde en double": "spectral curve ({label}): duplicate wavelength",

  // ---- cas WFE et détail Zernike ----
  "Cas WFE (thermique, etc.)": "WFE cases (thermal, etc.)",
  "+ Cas RMS": "+ RMS case",
  "+ Cas fichier": "+ File case",
  "Aucun cas WFE défini.": "No WFE case defined.",
  "Supprimer ce cas": "Delete this case",
  "{n} lignes · {file}": "{n} rows · {file}",
  "Convention Zernike": "Zernike convention",
  "Centre champ": "Field center",
  "Bord gauche": "Left edge",
  "Bord droit": "Right edge",
  "Détail Zernike": "Zernike detail",
  "Front d'onde combiné (fausses couleurs) d'une colonne donnée, pour un cas WFE fichier chargé ci-dessus.":
    "Combined wavefront (false color) for a given column, for a file-based WFE case loaded above.",
  "Chargez un cas WFE « fichier » ci-dessus pour voir le détail (un cas RMS n'a pas de coefficients détaillés).":
    "Load a file-based WFE case above to see the detail (an RMS case has no detailed coefficients).",
  "Bande {b} · ": "Band {b} · ",
  "Colonne {c}": "Column {c}",
  "CSV illisible ou vide.": "Unreadable or empty CSV.",
  "P-V : ": "P-V: ",
  "RMS : ": "RMS: ",
  "Nom du cas WFE (ex. « Cas chaud », « Cas froid en orbite ») :": "WFE case name (e.g. “Hot case”, “Cold case in orbit”):",
  "WFE RMS pour ce cas (nm) :": "WFE RMS for this case (nm):",
  "Valeur invalide : un nombre est attendu (chiffres, signe moins autorisé).": "Invalid value: a number is expected (digits, minus sign allowed).",
  "Fichier illisible : CSV attendu au format « Detector_ID;Band;Column;Z0;...;Z36 » (OSA) ou « Detector_ID;Band;Column;Z1;...;Z37 » (Noll, Fringe), séparateur point-virgule.":
    "Unreadable file: CSV expected in the format “Detector_ID;Band;Column;Z0;...;Z36” (OSA) or “Detector_ID;Band;Column;Z1;...;Z37” (Noll, Fringe), semicolon separator.",
  "Choisissez la convention Zernike du cas (Noll ou Fringe) pour afficher le détail.":
    "Choose the Zernike convention of the case (Noll or Fringe) to display the detail.",
  "piston": "piston",
  "tilt (X)": "tilt (X)",
  "tilt (Y)": "tilt (Y)",
  "défocalisation": "defocus",
  "astigmatisme": "astigmatism",
  "astigmatisme oblique": "oblique astigmatism",
  "astigmatisme secondaire": "secondary astigmatism",
  "coma (X)": "coma (X)",
  "coma (Y)": "coma (Y)",
  "coma secondaire": "secondary coma",
  "trefoil": "trefoil",
  "trefoil oblique": "oblique trefoil",
  "tétrafoil": "tetrafoil",
  "tétrafoil oblique": "oblique tetrafoil",
  "sphérique": "spherical",

  // ---- schéma de l'électronique ----
  "gain global CWF": "overall gain CWF",
  "pleine échelle = full well": "full scale = full well",
  "mode à choisir": "mode to choose",
  "pleine échelle ADC": "ADC full scale",
  "Pour tracer la courbe, renseigner": "To plot the curve, fill in",
  "la résolution ADC": "the ADC resolution",
  "le full well": "the full well",
  "le mode": "the mode",
  "les champs du mode": "the mode fields",
  "bruit de lecture = {x} DN": "read noise = {x} DN",
  "Pleine échelle ADC au full well.": "ADC full scale at full well.",
  "L'ADC sature à {e} e⁻, {p} % du full well.": "The ADC saturates at {e} e⁻, {p}% of the full well.",
  "Full well atteint à {dn} DN, {p} % des codes.": "Full well reached at {dn} DN, {p}% of the codes.",
  "Lumière incidente": "Incident light",

  // ---- enregistrement et chargement ----
  "Un instrument porte déjà ce nom. Choisissez-en un autre.": "An instrument already has this name. Choose another one.",
  "Donnez un nom à l'instrument avant de l'enregistrer.": "Give the instrument a name before saving it.",
  "À corriger avant d'enregistrer : {list}.": "To fix before saving: {list}.",
  "Enregistrement…": "Saving…",
  "Échec de l'enregistrement : {msg}": "Saving failed: {msg}",
  "Limite de 20 instruments atteinte. Supprimez-en un pour en créer un nouveau.": "Limit of 20 instruments reached. Delete one to create a new one.",
  "Enregistré comme brouillon. Il manque : {list}.": "Saved as a draft. Missing: {list}.",
  "Enregistré.": "Saved.",
  "Charger ce fichier remplace toute la saisie en cours. Continuer ?": "Loading this file replaces everything currently entered. Continue?",
  "Fichier illisible : JSON attendu.": "Unreadable file: JSON expected.",

  // ---- démo publique (index.html) ----
  "Simulez les performances de votre instrument d'observation de la Terre": "Simulate the performance of your Earth observation instrument",
  "De l'instrument optique à l'image simulée": "From optical instrument to simulated image",
  "Analysez la qualité image : MTF, PSF et SNR": "Analyze image quality: MTF, PSF and SNR",
  "Pour la conception et l'analyse des systèmes d'imagerie spatiale": "For the design and analysis of space imaging systems",
  "Nysa est un simulateur d'images satellite conçu pour les ingénieurs et les équipes qui développent des systèmes d'observation de la Terre. À partir des caractéristiques de l'instrument, Nysa simule la formation de l'image en tenant compte de l'optique, du détecteur, des conditions d'acquisition et de l'atmosphère.": "Nysa is a satellite image simulator for engineers and teams developing Earth observation systems. From the instrument characteristics, Nysa simulates image formation, accounting for the optics, the detector, the acquisition conditions and the atmosphere.",
  "Explorez l'influence des paramètres instrumentaux sur la qualité de l'image, à travers la fonction de transfert de modulation (MTF), la fonction d'étalement du point (PSF) et le rapport signal sur bruit (SNR). Évaluez les compromis instrumentaux avant la réalisation du système.": "Explore how instrument parameters affect image quality through the modulation transfer function (MTF), the point spread function (PSF) and the signal-to-noise ratio (SNR). Evaluate instrument trade-offs before the system is built.",
  "Hypothèses et sources de la simulation d'images satellite | Nysa": "Satellite Image Simulation: Assumptions and Sources | Nysa",
  "Mentions légales et conditions d'essai | Nysa": "Legal Notice and Beta Terms | Nysa",
  "Politique de confidentialité | Nysa": "Privacy Policy | Nysa",
  "Simulation d'images satellite et qualité optique | Nysa": "Satellite Image Simulation and Optical Quality | Nysa",
  "Mentions légales et conditions d'essai": "Legal notice and beta terms",
  "Politique de confidentialité": "Privacy policy",
  "Optique, détecteur, acquisition : visualisez leur impact sur l'image avant de construire votre système.":
    "Optics, detector, acquisition: see their impact on the image before you build your system.",
  "Source": "Source",
  "Atmosphère": "Atmosphere",
  "Radiométrie": "Radiometry",
  "Accéder au simulateur complet": "Access the full simulator",
  "Choisissez une image source": "Choose a source image",
  "Configurez votre instrument": "Configure your instrument",
  "Vue": "View",
  "Image simulée": "Simulated image",
  "Image source": "Source image",
  "Graphes": "Plots",
  "Résolution au sol": "Ground resolution",
  "MTF à Nyquist": "MTF at Nyquist",
  "Facteur Q": "Q factor",
  "Rapport entre la coupure optique et la fréquence de Nyquist du détecteur. Q < 1 : le pixel limite. Q > 2 : l'optique limite.":
    "Ratio between the optical cutoff and the detector Nyquist frequency. Q < 1: the pixel is the limit. Q > 2: the optics are the limit.",
  "Déplacer vers le haut": "Move up",
  "Déplacer vers la gauche": "Move left",
  "Déplacer vers la droite": "Move right",
  "Déplacer vers le bas": "Move down",
  "Position du curseur de comparaison": "Comparison slider position",
  "Glissez sur l'image pour comparer": "Drag across the image to compare",
  "Ajusté": "Fit",
  "Fonction de transfert de modulation": "Modulation transfer function",
  "Pupille et front d'onde": "Pupil and wavefront",
  "avance de phase": "phase lead",
  "retard": "phase lag",
  "intensité relative": "relative intensity",
  "Vous travaillez sur votre propre instrument ?": "Working on your own instrument?",
  "Passez de la démonstration à la simulation complète de votre instrument.": "Move from the demo to the full simulation of your instrument.",
  "Accéder au simulateur complet →": "Access the full simulator →",
  "Chaîne de détection": "Detection chain",
  "Acquisition": "Acquisition",
  "Orbite et éclairement": "Orbit and illumination",
  "Plus de paramètres dans le simulateur complet →": "More parameters in the full simulator →",
  "Aperçu affiché": "Preview shown",
  "Lancer la simulation": "Run simulation",
  "Qu'est-ce que ça change ?": "What does it change?",
  "L'aperçu instantané est une approximation rapide. \"Lancer la simulation\" déclenche le calcul physique complet (optique, atmosphère et détecteur) sur les mêmes scènes.":
    "The instant preview is a fast approximation. “Run simulation” triggers the full physical computation (optics, atmosphere and detector) on the same scenes.",
  "Scènes : IGN, BD ORTHO® 2023, Licence Ouverte Etalab 2.0.": "Scenes: IGN, BD ORTHO® 2023, Etalab Open Licence 2.0.",
  "Hypothèses et sources": "Assumptions and sources",
  "Pitch pixel": "Pixel pitch",
  "Temps d'intégration": "Integration time",
  "Étages TDI": "TDI stages",
  "Altitude": "Altitude",
  "Élévation solaire": "Sun elevation",
  "Plus la pupille est grande, plus l'image peut être nette (limite de diffraction) et plus elle reçoit de lumière.": "The larger the pupil, the sharper the image can be (diffraction limit) and the more light it collects.",
  "Angle de vue d'un pixel. Avec l'altitude, il fixe la taille d'un pixel au sol (GSD) : un petit iFoV donne une image plus fine.": "Viewing angle of one pixel. Together with altitude, it sets the pixel size on the ground (GSD): a small iFoV gives a finer image.",
  "Défauts de surface de l'optique, en nm RMS. Ils étalent la lumière et font perdre du contraste. Ici, ils sont représentés par un défocus équivalent.": "Surface errors of the optics, in nm RMS. They spread the light and reduce contrast. Here they are represented by an equivalent defocus.",
  "Bruit ajouté à chaque lecture d'un pixel, en électrons. Il domine surtout quand l'image est sombre.": "Noise added at each pixel readout, in electrons. It dominates mostly when the image is dark.",
  "Écart de sensibilité entre les colonnes du détecteur. Un capteur à balayage en tire des rayures verticales, atténuées par la racine du nombre d'étages TDI.": "Sensitivity differences between detector columns. A pushbroom sensor turns them into vertical stripes, reduced by the square root of the number of TDI stages.",
  "Électrons créés par la chaleur dans le pixel, même sans lumière. Ils ajoutent du bruit, surtout aux longs temps d'intégration.": "Electrons created by heat in the pixel, even without light. They add noise, especially at long integration times.",
  "Hauteur du satellite. Plus il est haut, plus un pixel couvre de sol (GSD plus grand).": "Height of the satellite. The higher it is, the more ground a pixel covers (larger GSD).",
  "Hauteur du soleil au-dessus de l'horizon. Plus elle est grande, plus la scène est éclairée et plus le signal est fort. La photo de la scène est fixe : l'élévation modifie l'éclairement calculé, pas les ombres visibles sur l'image.": "Height of the sun above the horizon. The higher it is, the brighter the scene and the stronger the signal. The scene photo is fixed: elevation changes the computed illumination, not the shadows visible in the image.",
  "Réinitialisation des valeurs": "Reset",
  "Durée pendant laquelle un pixel collecte la lumière. Plus elle est longue, plus le signal augmente. Le minimum est le temps que met le satellite à parcourir un pixel au sol : il dépend de l'iFoV et de l'altitude.": "Time during which a pixel collects light. The longer it is, the stronger the signal. The minimum is the time the satellite takes to travel one pixel on the ground: it depends on the iFoV and the altitude.",
  "Nombre de lectures additionnées de la même ligne du sol. Il augmente le signal et le SNR, et atténue les rayures du PRNU. 1 = pas de TDI.": "Number of readouts summed for the same ground line. It increases the signal and the SNR, and reduces PRNU stripes. 1 = no TDI.",
  "Hypothèse de ce réglage": "Assumption behind this setting",
  "Image simplifiée": "Simplified image",
  "Démonstration pédagogique : l'image est une approximation simplifiée, calculée dans votre navigateur et mise à jour à chaque mouvement de curseur. Pour une vraie simulation, utilisez le simulateur complet.": "Educational demo: the image is a simplified approximation, computed in your browser and updated each time you move a slider. For a real simulation, use the full simulator.",
  "Pupille annulaire, obscuration centrale ε = {e}. Front d'onde plat : la PSF est une tache d'Airy.":
    "Annular pupil, central obscuration ε = {e}. Flat wavefront: the PSF is an Airy pattern.",
  "Budget d'erreur de front d'onde de <b>{w} nm RMS</b>, soit ±{p} onde en crête, modélisé par un étalement équivalent de la PSF. C'est cette carte de phase qui la déforme ci-contre.":
    "Wavefront error budget of <b>{w} nm RMS</b>, i.e. ±{p} wave peak, modeled as an equivalent spreading of the PSF. This phase map is what distorts it, as shown here.",
  "Échelle logarithmique sur 4 décades. La tache d'Airy mesure <b>{a} m</b> au sol, pour un pixel de <b>{g} m</b>.":
    "Logarithmic scale over 4 decades. The Airy disk measures <b>{a} m</b> on the ground, for a pixel of <b>{g} m</b>.",
  "<span class='flag'>La tache déborde largement du pixel</span> : c'est l'optique qui limite la résolution.":
    "<span class='flag'>The spot extends well beyond the pixel</span>: the optics limit the resolution.",
  "Tache et pixel sont du même ordre : l'échantillonnage suit l'optique.": "Spot and pixel are of the same order: the sampling matches the optics.",
  "Focale ≈ <b>{f}</b> · F/# ≈ <b>{n}</b>, dérivés du pitch et de l'iFoV.": "Focal length ≈ <b>{f}</b> · F/# ≈ <b>{n}</b>, derived from the pitch and the iFoV.",
  "<span class='flag'>Q = {q}, inférieur à 1.</span> L'optique transmet encore du contraste au-delà de Nyquist : ce contenu trop fin pour le pixel se replie dans l'image sous forme d'artefacts. C'est un choix de conception assumé, pas un défaut. Il privilégie le rapport signal/bruit et la largeur de fauchée.":
    "<span class='flag'>Q = {q}, below 1.</span> The optics still transmit contrast beyond Nyquist: this content, too fine for the pixel, folds back into the image as artifacts. This is a deliberate design choice, not a flaw. It favors signal-to-noise ratio and swath width.",
  "Q = {q}, supérieur à 2. Le pixel n'est plus le facteur limitant : affiner le détecteur n'apporterait rien tant que la pupille ne grandit pas.":
    "Q = {q}, above 2. The pixel is no longer the limiting factor: a finer detector would bring nothing as long as the pupil does not grow.",
  "Q = {q}. L'échantillonnage est accordé à la coupure optique : optique et détecteur pèsent du même ordre dans le budget de contraste.":
    "Q = {q}. The sampling is matched to the optical cutoff: optics and detector weigh about the same in the contrast budget.",
  "fréquence spatiale au sol (cycles/m)": "ground spatial frequency (cycles/m)",
  "contraste transmis": "transmitted contrast",
  "optique (pupille + WFE)": "optics (pupil + WFE)",
  "détecteur": "detector",
  "chaîne complète": "full chain",
  "Aperçu, lancer simulation": "Preview, run simulation",
  "Simulation en cours": "Simulation running",
  "Simulation terminée.": "Simulation complete.",
  "Quota atteint. Réessayez dans quelques minutes.": "Quota reached. Please try again in a few minutes.",
  "Le serveur a refusé la requête ({status}).": "The server rejected the request ({status}).",
  "Image de résultat illisible.": "Unreadable result image.",
  "Nouvelle tentative ({a}/{m})…": "Retrying ({a}/{m})…",
  "Serveur injoignable. L'aperçu navigateur reste disponible.": "Server unreachable. The browser preview remains available.",
  // ---- nouvelle page d'accueil (03/12/2026) ----
  "Pour les équipes": "For teams",
  "Méthode": "Method",
  "Tarifs": "Pricing",
  "Lecture": "Reading",
  "Expert": "Expert",
  "Découverte": "Discovery",
  "Se connecter": "Sign in",
  "Essai gratuit": "Free trial",
  "Expérience n° 0": "Experiment no. 0",
  "Ou simulez votre propre instrument →": "Or simulate your own instrument →",
  "Scène réelle": "Real scene",
  "Vue par votre satellite": "Seen by your satellite",
  "Fig. 1.": "Fig. 1.",
  "Aéroport, BD ORTHO IGN. Glissez sur l'image.": "Airport, IGN BD ORTHO. Drag across the image.",
  "Simuler mes propres images →": "Simulate my own images →",
  "Carnet d'expériences": "Experiment notebook",
  "Cinq planches pour comprendre une image satellite.": "Five plates to understand a satellite image.",
  "Une question, un curseur, une explication. En lecture Découverte ou Expert.": "One question, one slider, one explanation. In Discovery or Expert reading.",
  "Étude personnalisée": "Custom study",
  "Sur devis": "On quotation",
  "Les métriques associées": "Associated metrics",
  "MTF, PSF, SNR et budget de bruit, par bande et dans toutes les directions": "MTF, PSF, SNR and noise budget, per band and in every direction",
  "Mentions légales et conditions générales | Nysa": "Legal Notice and General Terms | Nysa",
  "PAGE 01": "PAGE 01",
  "PAGE 02": "PAGE 02",
  "PAGE 03": "PAGE 03",
  "PAGE 04": "PAGE 04",
  "PAGE 05": "PAGE 05",
  "Déplacez le curseur pour voir son effet sur l'image.": "Move the slider to see its effect on the image.",
  "Lisez une page du carnet, puis refaites la simulation dans votre espace, avec les mêmes réglages.": "Read a page of the notebook, then rerun the simulation in your workspace with the same settings.",
  "Simulation d'images d'observation de la Terre.": "Earth observation image simulation.",
  "IMAGES SOURCES": "SOURCE IMAGES",
  "PLANCHE 01": "PLATE 01",
  "Même GSD, netteté différente ?": "Same GSD, different sharpness?",
  "Essayer →": "Try it →",
  "PLANCHE 02": "PLATE 02",
  "Optique et pixel": "Optics and pixel",
  "Où sont passés les détails ?": "Where did the details go?",
  "PLANCHE 03": "PLATE 03",
  "Voyez-vous le bruit ?": "Can you see the noise?",
  "PLANCHE 04": "PLATE 04",
  "Un miroir hexagonal laisse-t-il une signature ?": "Does a hexagonal mirror leave a signature?",
  "PLANCHE 05": "PLATE 05",
  "Que cache l’atmosphère ?": "What does the atmosphere hide?",
  "Bientôt": "Soon",
  "À venir": "Coming soon",
  "Simulateur complet": "Full simulator",
  "Décrivez l'optique, le détecteur et l'orbite. Nysa calcule l'image de chaque bande et ses mesures de qualité, avant que l'instrument existe.": "Describe the optics, the detector and the orbit. Nysa computes the image of each band and its quality metrics, before the instrument exists.",
  "01 · INSTRUMENT": "01 · INSTRUMENT",
  "Pupille libre, Zernike, détecteur, bruit, TDI.": "Free pupil, Zernike, detector, noise, TDI.",
  "02 · ACQUISITION": "02 · ACQUISITION",
  "Orbite, soleil, temps d'intégration, scène.": "Orbit, sun, integration time, scene.",
  "03 · MESURES": "03 · METRICS",
  "Image par bande, MTF, PSF, SNR, révisions.": "Image per band, MTF, PSF, SNR, revisions.",
  "Essai gratuit du simulateur": "Free trial of the simulator",
  "Parler de ma mission": "Talk about my mission",
  "FIG. 2 · BANDE R · MTF 0,14 · SNR 64": "FIG. 2 · R BAND · MTF 0.14 · SNR 64",
  "RÉV. B": "REV. B",
  "Pupille": "Pupil",
  "D 0,12 m · obsc. 0,04": "D 0.12 m · obsc. 0.04",
  "6,0 µrad · 3,06 m": "6.0 µrad · 3.06 m",
  "5,5 µm · TDI 8": "5.5 µm · TDI 8",
  "Orbite": "Orbit",
  "Bandes": "Bands",
  "B · V · R · NIR": "B · G · R · NIR",
  "Lecture Expert": "Expert reading",
  "Pour concevoir": "To design",
  "Bureaux d'études, équipes instrument, startups spatiales : comparez des choix de conception sur l'image elle-même, avec des hypothèses écrites et des sources.": "Engineering firms, instrument teams, space startups: compare design choices on the image itself, with written assumptions and sources.",
  "Lecture Découverte": "Discovery reading",
  "Pour comprendre": "To understand",
  "Étudiants, enseignants, curieux : voyez pourquoi une image satellite est nette, floue ou bruitée, en bougeant un seul curseur.": "Students, teachers, curious minds: see why a satellite image is sharp, blurry or noisy, by moving a single slider.",
  "Ouvrir le carnet": "Open the notebook",
  "Simulation d'images d'observation de la Terre. Du photon au pixel.": "Earth observation image simulation. From photon to pixel.",
  "MÉTHODE": "METHOD",
  "SCÈNES": "SCENES",
  "CONTACT": "CONTACT",
  "Mentions légales": "Legal notice",
  "Confidentialité": "Privacy",
  "Comparer la scène réelle et l'image simulée": "Compare the real scene and the simulated image",
  "Quatre réglages. <em>Une image.</em>": "Four settings. <em>One image.</em>",
  "Et votre instrument ? <em>Décrivez-le, Nysa simule ses images.</em>": "What about your instrument? <em>Describe it, Nysa simulates its images.</em>",
  "Concevez votre mission,<br/><em>voyez ses images.</em>": "Design your mission,<br/><em>see its images.</em>",
  "Que verrait <em>votre</em> instrument ?": "What would <em>your</em> instrument see?",
  "Le bruit domine : l'image grésille. Ajoutez des étages TDI ou agrandissez le miroir.": "Noise dominates: the image is grainy. Add TDI stages or enlarge the mirror.",
  "SNR = {snr} : bruits de photons et de lecture dominants. Le SNR croît comme √N.": "SNR = {snr}: photon and read noise dominate. SNR grows as √N.",
  "Le miroir est trop petit pour ce pixel : la lumière s'étale sur plusieurs pixels.": "The mirror is too small for this pixel: the light spreads over several pixels.",
  "Q = {q} : coupure optique proche de Nyquist ou en dessous, l'optique limite.": "Q = {q}: optical cutoff near or below Nyquist, the optics are the limit.",
  "Les défauts de polissage du miroir brouillent l'image, même avec un grand miroir.": "Mirror polishing errors blur the image, even with a large mirror.",
  "WFE = {w} nm RMS : facteur de MTF ≈ {m} (approximation).": "WFE = {w} nm RMS: MTF factor ≈ {m} (approximation).",
  "C'est maintenant le pixel qui limite : réduisez la taille du pixel au sol.": "Now the pixel is the limit: reduce the ground pixel size.",
  "Q = {q} < 1 : le pixel limite, repliement de spectre possible.": "Q = {q} < 1: the pixel is the limit, aliasing possible.",
  "Bel équilibre entre le miroir, le pixel et le bruit : l'avion est net et lisible.": "A good balance between mirror, pixel and noise: the aircraft is sharp and readable.",
  "Q = {q}, MTF = {mtf}, SNR = {snr} : compromis équilibré.": "Q = {q}, MTF = {mtf}, SNR = {snr}: balanced trade-off.",
  "Taille du miroir": "Mirror size",
  "Diamètre de pupille D": "Pupil diameter D",
  "Taille d'un pixel au sol": "Ground pixel size",
  "iFoV (GSD à 620 km)": "iFoV (GSD at 620 km)",
  "Défauts de l'optique": "Optical errors",
  "Temps de pose": "Exposure time",
  // ---- menu de gauche, nouvelle organisation (03/12/2026) ----
  "Nouvelle simulation": "New simulation",
  "Travail": "Work",
  "Apprendre": "Learn",
  "Carnet": "Notebook",
  // ---- menu en trois sections et page Études (11/12/2026) ----
  "Simulations": "Simulations",
  "Mes simulations": "My simulations",
  "Mes instruments": "My instruments",
  "Comparaison": "Comparison",
  "Administration": "Administration",
  "Études": "Studies",
  "Des études sur mesure sur votre instrument ou votre système, réalisées en prestation indépendante.": "Tailor-made studies on your instrument or system, carried out as an independent service.",
  "Une étude sur mesure": "A tailor-made study",
  "Le simulateur répond aux questions que vous savez poser. Une étude va plus loin : vous décrivez un besoin (spécifier un instrument, comparer deux conceptions, fixer une tolérance), je le traite avec la chaîne de simulation complète, et le résultat vous est livré dans cet espace.": "The simulator answers the questions you know how to ask. A study goes further: you describe a need (specifying an instrument, comparing two designs, setting a tolerance), I work on it with the full simulation chain, and the result is delivered to you in this space.",
  "Comment ça se passe": "How it works",
  "Vous décrivez votre question et ce dont vous disposez : données de l'instrument, contraintes, échéance.": "You describe your question and what you have: instrument data, constraints, deadline.",
  "Nous cadrons ensemble le périmètre et les livrables, puis je vous envoie une proposition.": "We define the scope and deliverables together, then I send you a proposal.",
  "Les images, les analyses et le rapport arrivent ici. Vous les explorez avec les mêmes outils que vos simulations.": "The images, analyses and report arrive here. You explore them with the same tools as your simulations.",
  "Me contacter": "Contact me",
  "Flora Gabriagues, ingénieure en qualité image des instruments d'observation de la Terre.": "Flora Gabriagues, image quality engineer for Earth observation instruments.",
  "Écrire un message": "Write a message",
  "Un exemple": "An example",
  "Cet exemple montre le format d'une étude : une question, des livrables à explorer, une synthèse.": "This example shows the format of a study: a question, deliverables to explore, a summary.",
  "Une vraie étude part de votre instrument et de votre question. Je la réalise en prestation indépendante, et les résultats vous sont livrés dans votre espace.": "A real study starts from your instrument and your question. I carry it out as an independent service, and the results are delivered to your space.",
  "Comment se passe une étude": "How a study works",
  "Exemple": "Example",
  "Que peut-on reconnaître avec cet instrument ?": "What can this instrument recognise?",
  "Trois scènes simulées avec l'instrument d'exemple de Nysa : une ville, des avions, un port. Pour chaque objet, combien de pixels il occupe et ce que l'image en montre.": "Three scenes simulated with the Nysa example instrument: a city, aircraft, a port. For each object, how many pixels it covers and what the image shows of it.",
  "3 livrables et une synthèse": "3 deliverables and a summary",
  "Ouvrir l'exemple": "Open the example",
  "Les études réalisées pour votre compte apparaîtront ici, avec leurs livrables et leur rapport.": "Studies carried out for your account will appear here, with their deliverables and report.",
  "Exemple d'étude | Nysa": "Example study | Nysa",
  "Exemple d'étude": "Example study",
  "← Études": "← Studies",
  "Exemple d'étude, réalisé avec l'instrument d'exemple de Nysa et trois scènes de démonstration.": "Example study, carried out with the Nysa example instrument and three demonstration scenes.",
  "La question": "The question",
  "Un instrument se juge à ce qu'il permet de voir. Pour trois objets courants (une voiture, un avion de ligne, un bateau de plaisance), l'étude regarde combien de pixels chacun occupe dans l'image simulée, avec quel contraste et quel rapport signal à bruit.": "An instrument is judged by what it lets you see. For three common objects (a car, an airliner, a pleasure boat), the study looks at how many pixels each covers in the simulated image, with what contrast and what signal-to-noise ratio.",
  "Conditions de prise de vue": "Acquisition conditions",
  "Livrables": "Deliverables",
  "Synthèse": "Summary",
  "Objet": "Object",
  "Longueur": "Length",
  "Pixels sur l'objet": "Pixels on the object",
  "Ce que montre l'image": "What the image shows",
  "Seuils indicatifs, inspirés des critères de Johnson : moins de 3 pixels, l'objet se devine ; de 3 à 8, il se repère ; de 8 à 20, il se reconnaît ; au-delà, ses détails se lisent. Le contraste avec le fond et le bruit peuvent décaler ces seuils.": "Indicative thresholds, inspired by the Johnson criteria: under 3 pixels, the object can barely be guessed; from 3 to 8, it can be spotted; from 8 to 20, it can be recognised; beyond, its details can be read. Contrast with the background and noise can shift these thresholds.",
  "Vous vous posez une question de ce type sur votre instrument ?": "Do you have a question like this about your instrument?",
  "Élévation du Soleil": "Sun elevation",
  "Pas au sol": "Ground sampling distance",
  "MTF à Nyquist (bande la plus faible)": "MTF at Nyquist (weakest band)",
  "SNR moyen (bande la plus faible)": "Mean SNR (weakest band)",
  "Pixels saturés": "Saturated pixels",
  "Ouvrir dans la visionneuse": "Open in the viewer",
  "Voiture": "Car",
  "Avion de ligne": "Airliner",
  "Bateau de plaisance": "Pleasure boat",
  "L'objet se devine à peine.": "The object can barely be guessed.",
  "L'objet se repère, sa forme reste grossière.": "The object can be spotted, its shape stays coarse.",
  "L'objet se reconnaît.": "The object can be recognised.",
  "Les détails de l'objet se lisent.": "The object's details can be read.",
  "← Mes instruments": "← My instruments",
  "Créer un instrument": "Create an instrument",
  "Modifier l'instrument": "Edit the instrument",
  "Optique, détecteur et électronique : les caractéristiques utilisées par la simulation.": "Optics, detector and electronics: the characteristics used by the simulation.",
  "Études réalisées pour vous": "Studies carried out for you",
  "Livrables, rapport et échanges de chaque étude.": "Deliverables, report and discussion for each study.",
  "Études | Nysa": "Studies | Nysa",
  "Connaissances": "Knowledge",
  "Les études réalisées pour vous : livrables, rapport et échanges.": "Studies carried out for you: deliverables, report and discussion.",
  "Aucune étude pour l'instant.": "No studies yet.",
  "Quand une étude est réalisée pour votre compte, ses livrables et son rapport apparaissent ici.": "When a study is carried out for your account, its deliverables and report appear here.",
  "Cas d'usage": "Use cases",
  "Suivez le signal, de la scène au pixel.": "Follow the signal, from the scene to the pixel.",
  "luminance réelle": "real radiance",
  "angle zénithal solaire": "solar zenith angle",
  "pupille réelle": "real pupil",
  "bruit de photons, PRNU": "photon noise, PRNU",
  "courant d'obscurité": "dark current",
  "gain, ADC, niveau noir": "gain, ADC, black level",
  "image par bande (DN)": "image per band (DN)",
  "Montrez l'effet d'une WFE importante ou d'un SNR insuffisant sur l'image pour appuyer la discussion avec le fournisseur.": "Show how a large WFE or an insufficient SNR affects the image to support the discussion with your supplier.",
  "Préparez vos revues avec des images et des vidéos comparatives, prêtes à projeter.": "Prepare your reviews with comparison images and videos, ready to present.",
  "altitude, angle zénithal solaire": "altitude, solar zenith angle",
  "Repérer un risque tôt": "Spot a risk early",
  "Diamètre, pixel, TDI : voyez tôt l'effet de chaque variante sur l'image, avant d'engager l'étude détaillée.": "Diameter, pixel, TDI: see early how each variant affects the image, before committing to the detailed study.",
  "Illustrer une exigence": "Illustrate a requirement",
  "Montrez l'effet d'un WFE ou d'un SNR insuffisant sur l'image pour appuyer la discussion avec le fournisseur.": "Show how an insufficient WFE or SNR affects the image to support the discussion with your supplier.",
  "Tester sur un instrument d'essai": "Try it on a sample instrument",
  "Géométrie de pupille": "Pupil geometry",
  "diamètre, obstruction, araignée": "diameter, obscuration, spider",
  "coefficients de Zernike": "Zernike coefficients",
  "fiche technique du capteur": "sensor datasheet",
  "altitude, hauteur du soleil": "altitude, sun elevation",
  "Partez de vos données de conception.": "Start from your design data.",
  "Partez de ce que vous avez déjà :<br>vos données de conception.": "Start from what you already have:<br>your design data.",
  "Partez de ce que vous avez déjà : vos données de conception.": "Start from what you already have: your design data.",
  "Simulez l'image de votre satellite.": "Simulate your satellite's image.",
  "Déplacez un curseur pour voir l'effet de chaque paramètre.": "Move a slider to see the effect of each parameter.",
  "réel": "real",
  "simulé": "simulated",
  "Aéroport, IGN": "Airport, IGN",
  "Aix-en-Provence, IGN": "Aix-en-Provence, IGN",
  "Diamètre 0,35 m": "Diameter 0.35 m",
  "référence": "reference",
  "Hypothèses": "Assumptions",
  // ---- éditeur de pupille libre et choix de la forme de pupille (27/11/2026) ----
  "Éditeur de pupille libre": "Free pupil editor",
  "Appliquer à l'instrument": "Apply to the instrument",
  "Annuler": "Cancel",
  "Ajouter une forme": "Add a shape",
  "+ Cercle": "+ Circle",
  "+ Rectangle": "+ Rectangle",
  "+ Polygone régulier": "+ Regular polygon",
  "+ Polygone libre": "+ Free polygon",
  "+ Supports": "+ Spider vanes",
  "Cercle": "Circle",
  "Rectangle": "Rectangle",
  "Polygone régulier": "Regular polygon",
  "Polygone libre": "Free polygon",
  "Supports": "Spider vanes",
  "Les formes s'appliquent dans l'ordre de la liste : « Ajouter » réunit, « Retirer » découpe. Un support retire toujours de la matière.": "Shapes are applied in list order: “Add” merges, “Subtract” cuts out. A spider vane always removes material.",
  "Exemple : cercle, obscuration, 3 supports": "Example: circle, obscuration, 3 spider vanes",
  "Exemple : 18 hexagones": "Example: 18 hexagons",
  "Tout effacer": "Clear all",
  "Formes": "Shapes",
  "Aperçu de la pupille": "Pupil preview",
  "Cran de rotation": "Rotation step",
  "Pas de grille": "Grid step",
  "Automatique": "Automatic",
  "Aimantation": "Snapping",
  "Sur la grille": "To the grid",
  "Aucune": "None",
  "Demi-largeur de la vue": "View half-width",
  "Terminer": "Finish",
  "pupille obtenue": "resulting pupil",
  "forme ajoutée": "added shape",
  "forme retirée": "subtracted shape",
  "Souris : glisser une forme pour la déplacer, glisser la poignée ronde pour la tourner (par crans). Alt maintenu : sans aimantation. Échap : annuler le geste en cours.": "Mouse: drag a shape to move it, drag the round handle to rotate it (in steps). Hold Alt: no snapping. Esc: cancel the current gesture.",
  "Valeurs calculées": "Computed values",
  "Surface": "Area",
  "Ø équivalent (surface)": "Equivalent Ø (area)",
  "Étendue": "Extent",
  "({a} ajoutées, {s} retirées)": "({a} added, {s} subtracted)",
  "D_small est la plus petite largeur de la pupille (enveloppe convexe). D_large est le diamètre du plus petit cercle qui l'englobe. La surface est exacte.": "D_small is the smallest width of the pupil (convex hull). D_large is the diameter of the smallest circle enclosing it. The area is exact.",
  "Importer ou exporter (JSON)": "Import or export (JSON)",
  "Le bloc qui sera envoyé au serveur. Vous pouvez aussi y coller une pupille (par exemple celle d'un fichier de test) puis cliquer sur « Appliquer le JSON ».": "The block that will be sent to the server. You can also paste a pupil into it (for example from a test file), then click “Apply JSON”.",
  "Appliquer le JSON": "Apply JSON",
  "Copier": "Copy",
  "Copié.": "Copied.",
  "Pupille chargée : {n} forme(s).": "Pupil loaded: {n} shape(s).",
  "JSON illisible : {msg}": "Unreadable JSON: {msg}",
  "Pupille invalide.": "Invalid pupil.",
  "Corrigez les formes signalées dans la liste.": "Fix the shapes flagged in the list.",
  "Grille agrandie à {s} m pour rester lisible.": "Grid enlarged to {s} m to stay readable.",
  "vue ± {h} m": "view ± {h} m",
  "{type}, Ø {d} m": "{type}, Ø {d} m",
  "{type}, {w} × {h} m": "{type}, {w} × {h} m",
  "{n} côtés, {ff} m entre côtés": "{n} sides, {ff} m across flats",
  "{type}, {n} points": "{type}, {n} points",
  "{type}, {n} bras de {w} m": "{type}, {n} vanes of {w} m",
  "Mode": "Mode",
  "Un support retire toujours de la matière.": "A spider vane always removes material.",
  "Ajouter": "Add",
  "Retirer": "Subtract",
  "Diamètre": "Diameter",
  "Largeur": "Width",
  "Hauteur": "Height",
  "Nombre de côtés (3 à 12)": "Number of sides (3 to 12)",
  "Distance entre côtés opposés": "Distance between opposite sides",
  "Largeur d'un bras": "Width of one vane",
  "Position X": "Position X",
  "Position Y": "Position Y",
  "Rotation (cran de {c}°)": "Rotation ({c}° step)",
  "Un cran vers la droite": "One step clockwise",
  "Un cran vers la gauche": "One step counterclockwise",
  "Rotation de la forme": "Shape rotation",
  "Points du contour, avant rotation et translation (m)": "Outline points, before rotation and translation (m)",
  "Point {n}, X": "Point {n}, X",
  "Point {n}, Y": "Point {n}, Y",
  "Tracer à la souris": "Draw with the mouse",
  "Centrer le pivot": "Center the pivot",
  "La rotation se fait autour de l'origine des points. Tracée à la souris, la forme a son pivot en son centre ; « Centrer le pivot » le replace au centre d'une forme saisie à la main, sans la déplacer. Le contour ne doit pas se croiser.": "Rotation is about the origin of the points. When drawn with the mouse, the shape has its pivot at its center; “Center the pivot” puts it back at the center of a hand-entered shape, without moving it. The outline must not cross itself.",
  "Direction des bras (degrés, 0° vers +X, sens trigonométrique)": "Vane directions (degrees, 0° toward +X, counterclockwise)",
  "Direction du bras {n}": "Direction of vane {n}",
  "Supprimer ce bras": "Delete this vane",
  "+ Ajouter un bras": "+ Add a vane",
  "Répartir": "Spread",
  "Nombre de bras": "Number of vanes",
  "bras à partir de": "vanes starting from",
  "Premier angle": "First angle",
  "Appliquer": "Apply",
  "ajoute": "adds",
  "retire": "subtracts",
  "Monter": "Move up",
  "Monter dans la liste": "Move up in the list",
  "Descendre": "Move down",
  "Descendre dans la liste": "Move down in the list",
  "Dupliquer": "Duplicate",
  "Dupliquer la forme": "Duplicate the shape",
  "Supprimer": "Delete",
  "Supprimer la forme": "Delete the shape",
  "Aucune forme. Ajoutez-en une avec les boutons ci-dessus.": "No shape. Add one with the buttons above.",
  "Remplacer les formes actuelles par cet exemple ?": "Replace the current shapes with this example?",
  "Effacer toutes les formes ?": "Clear all shapes?",
  "Fermer sans appliquer ? Les modifications de la pupille seront perdues.": "Close without applying? The pupil changes will be lost.",
  "Tracé du polygone libre {i} : {n} point(s).": "Drawing free polygon {i}: {n} point(s).",
  "Cliquez pour poser les points.": "Click to place the points.",
  "Cliquez sur le premier point (cercle) ou sur Terminer pour fermer.": "Click the first point (circle) or Finish to close.",
  "Retour arrière : retire le dernier point.": "Backspace: removes the last point.",
  "Forme de la pupille": "Pupil shape",
  "Circulaire": "Circular",
  "Libre": "Free",
  "Pupille libre": "Free pupil",
  "Définir la pupille": "Define the pupil",
  "Modifier la pupille": "Edit the pupil",
  "Aucune pupille définie.": "No pupil defined.",
  "Pupille libre non valide : ouvrez l'éditeur pour la corriger.": "Free pupil not valid: open the editor to fix it.",
  "Le diamètre, l'obscuration et les supports se déduisent de la forme dessinée. Le flux collecté est proportionnel à la surface de la pupille.": "The diameter, obscuration and spider vanes are derived from the drawn shape. The collected flux is proportional to the pupil area.",
  "Les valeurs circulaires sont conservées : vous pouvez revenir au mode circulaire.": "The circular values are kept: you can switch back to the circular mode.",
  "Pupille libre du fichier non valide : elle est ignorée.": "The free pupil in the file is not valid: it is ignored.",
  // ---- page d'accueil, démonstration avec le moteur du navigateur (03/12/2026) ----
  "Tous les paramètres": "All parameters",
  "Scènes BD ORTHO IGN.": "IGN BD ORTHO scenes.",
  "WFE = {w} nm RMS : le front d'onde dégradé fait chuter la MTF.": "WFE = {w} nm RMS: the degraded wavefront lowers the MTF.",
  // ---- accueil refait (04/12/2026) ----
  "Simulateur": "Simulator",
  "Défiler": "Scroll",
  "Et si c'était votre instrument ?": "What if it were your instrument?",
  "Diamètre, focale, obstruction, araignée, détecteur : vous décrivez votre télescope, Nysa en tire l'image qu'il donnerait.": "Diameter, focal length, obstruction, spider, detector: describe your telescope and Nysa produces the image it would give.",
  "Prototyper mon instrument": "Prototype my instrument",
  "lumière": "light",
  "M2 sur son araignée": "M2 on its spider",
  "M1 percé": "M1 with a hole",
  "plan focal": "focal plane",
  "ENSUITE, LE SIGNAL TRAVERSE LA CHAÎNE": "THEN THE SIGNAL GOES THROUGH THE CHAIN",
  "CHAQUE ÉTAPE EST CALCULÉE": "EVERY STAGE IS COMPUTED",
  "Scène": "Scene",
  "luminance réelle": "real radiance",
  "voile, transmission": "haze, transmission",
  "MTF, aberrations": "MTF, aberrations",
  "bruit de photons": "photon noise",
  "lecture, quantification": "readout, quantization",
  "Image": "Image",
  "pixels en sortie": "output pixels",
  "Sections": "Sections",
  "Schéma d'un télescope Cassegrain : la lumière entre, se réfléchit sur deux miroirs et atteint le détecteur.": "Diagram of a Cassegrain telescope: light enters, reflects off two mirrors and reaches the detector.",
  "Changez un réglage, l'image change.": "Change one setting, the image changes.",
  // ---- accueil, blocs 2 et 3 refaits (07/12/2026) ----
  "Pour les équipes instrument": "For instrument teams",
  "Vos données d'ingénierie, vues comme une image": "Your engineering data, seen as an image",
  "Front d'onde": "Wavefront",
  "Zernike": "Zernike",
  "datasheet": "datasheet",
  "altitude, soleil": "altitude, sun",
  "Tester mon instrument": "Test my instrument",
  "PHASE 0": "PHASE 0",
  "Trancher un compromis": "Settle a trade-off",
  "Diamètre, pixel, TDI : comparez les variantes sur l'image plutôt que sur un tableau de chiffres.": "Diameter, pixel, TDI: compare the options on the image rather than in a table of numbers.",
  "SPÉCIFICATION": "SPECIFICATION",
  "Justifier une exigence": "Justify a requirement",
  "Montrez ce qu'un WFE ou un SNR insuffisant fait à l'image avant de l'écrire dans le contrat fournisseur.": "Show what an insufficient WFE or SNR does to the image before writing it into the supplier contract.",
  "REVUE CLIENT": "CUSTOMER REVIEW",
  "Montrer le produit final": "Show the end product",
  "Une image parle à un décideur mieux qu'une courbe de MTF.": "An image speaks to a decision-maker better than an MTF curve.",
  "Lisez une planche, puis refaites la simulation dans votre espace.": "Read a plate, then rerun the simulation in your workspace.",
  "Moins de lumière, moins de signal : à partir de quand le bruit se voit-il ?": "Less light, less signal: when does the noise become visible?",
  "Lire →": "Read →",
  "Importer dans mon espace": "Import into my workspace",
  "Importer": "Import",
  "à venir": "coming soon",
  // ---- accueil : scène du port dans le haut de page (07/12/2026) ----
  "Bel équilibre entre le miroir, le pixel et le bruit : les conteneurs sont nets et lisibles.": "A good balance between mirror, pixel and noise: the containers are sharp and readable.",
  "Port, BD ORTHO IGN. Glissez sur l'image.": "Port, IGN BD ORTHO. Drag across the image.",
  // ---- accueil, version 5 (07/12/2026) ----
  "Port, IGN": "Port, IGN",
  "Simulez l'image que donnerait votre satellite, à partir de son instrument.": "Simulate the image your satellite would deliver, from its instrument.",
  "Q compare la finesse de l'optique à celle du pixel. Autour de 1 à 2 : les deux sont accordés.": "Q compares the sharpness of the optics with that of the pixel. Around 1 to 2: the two are matched.",
  "Découverte : mots simples. Expert : grandeurs d'ingénierie.": "Discovery: plain words. Expert: engineering quantities.",
  "Réinitialiser": "Reset",
  "Curseur": "Slider",
  "Mosaïque": "Mosaic",
  "Comparaison de 4 résultats": "Comparison of 4 results",
  "Config 1": "Config 1",
  "Config 2": "Config 2",
  "Config 3": "Config 3",
  "Config 4": "Config 4",
  "Comprendre une image satellite, une expérience à la fois.": "Understanding a satellite image, one experiment at a time.",
  "Lisez une planche, puis refaites la simulation dans votre espace, avec les mêmes réglages.": "Read a plate, then rerun the simulation in your workspace with the same settings.",
  "Deux instruments, le même pixel au sol. Pourquoi l'un lit les marquages et pas l'autre ?": "Two instruments, the same ground pixel. Why can one read the markings and not the other?",
  "Refaire dans mon espace": "Rerun in my workspace",
  "Refaire": "Rerun",
  "bientôt": "soon",
  "Une simulation fondée sur la physique, pas sur des filtres.": "A simulation based on physics, not on filters.",
  "Chaque étape de la chaîne est calculée à partir de grandeurs physiques. Les hypothèses et leurs sources sont écrites et consultables.": "Every stage of the chain is computed from physical quantities. The assumptions and their sources are written down and available.",
  "Ce qui est modélisé": "What is modeled",
  "luminance de la scène, éclairement solaire, transmission optique": "scene radiance, solar irradiance, optical transmission",
  "profil atmosphérique, aérosols, vapeur d'eau, ozone": "atmospheric profile, aerosols, water vapor, ozone",
  "diffraction de la pupille réelle, obstruction, araignée, front d'onde (Zernike)": "diffraction of the actual pupil, obstruction, spider, wavefront (Zernike)",
  "rendement quantique, bruit de photons, PRNU, courant d'obscurité, full well": "quantum efficiency, photon noise, PRNU, dark current, full well",
  "bruit de lecture, gain, ADC, niveau noir, TDI": "read noise, gain, ADC, black level, TDI",
  "Hypothèses et sources →": "Assumptions and sources →",
  "Ce que vous récupérez": "What you get",
  "L'image simulée, bande par bande": "The simulated image, band by band",
  "valeurs brutes (DN), TIFF jusqu'à 32 bits": "raw values (DN), TIFF up to 32 bits",
  "MTF, PSF, SNR et budget de bruit": "MTF, PSF, SNR and noise budget",
  "par bande, MTF dans toutes les directions": "per band, MTF in every direction",
  "Comparaison de 2 à 4 résultats": "Comparison of 2 to 4 results",
  "curseur, mosaïque, export vidéo mp4": "slider, mosaic, mp4 video export",
  "Conçu par une ingénieure en qualité image spatiale : conception de télescopes, spécification d'instruments, calibration en vol.": "Designed by a space image quality engineer: telescope design, instrument specification, in-flight calibration.",
  "Gratuit pendant la bêta. Un instrument d'exemple est prêt : première image en moins de 5 minutes.": "Free during the beta. An example instrument is ready: first image in under 5 minutes.",
  // ---- page Tarifs et barre du haut (07/12/2026) ----
  "Tarifs | Nysa": "Pricing | Nysa",
  "Pour votre instrument": "For your instrument",
  "Méthode et sources": "Method and sources",
  "Simple, sans engagement.": "Simple, no commitment.",
  "Essayez gratuitement, abonnez-vous quand votre instrument est prêt, ou confiez-nous l'étude.": "Try it for free, subscribe when your instrument is ready, or hand us the study.",
  "Essai": "Trial",
  "Découvrez Nysa sans créer de compte, avec un instrument d'exemple.": "Discover Nysa without creating an account, with an example instrument.",
  "Instrument d'exemple prêt à l'emploi": "Ready-to-use example instrument",
  "3 scènes réelles (ville, aéroport, port)": "3 real scenes (city, airport, port)",
  "Image simulée, MTF et SNR": "Simulated image, MTF and SNR",
  "Comparaison des résultats": "Comparison of results",
  "Sans carte bancaire": "No credit card",
  "Essayer maintenant": "Try it now",
  "Individuel": "Individual",
  "/ mois": "/ month",
  "TVA non applicable, art. 293 B du CGI": "VAT not applicable, art. 293 B of the French CGI",
  "Simulez vos propres instruments, de la pupille au convertisseur.": "Simulate your own instruments, from the pupil to the converter.",
  "Jusqu'à 20 instruments et 20 résultats sauvegardés": "Up to 20 instruments and 20 saved results",
  "Pupille libre, front d'onde Zernike, TDI": "Free pupil, Zernike wavefront, TDI",
  "Image en valeurs brutes, TIFF jusqu'à 32 bits": "Image in raw values, TIFF up to 32 bits",
  "MTF, PSF, SNR et budget de bruit par bande": "MTF, PSF, SNR and noise budget per band",
  "Comparaison de 2 à 4 résultats côte à côte": "Side-by-side comparison of 2 to 4 results",
  "Résiliable à tout moment": "Cancel at any time",
  "Export vidéo mp4 avec curseur": "mp4 video export with slider",
  "Prêt pour une revue client ou un support de communication.": "Ready for a customer review or a communication deck.",
  "S'abonner": "Subscribe",
  "Équipe": "Team",
  "Tout l'Individuel, pour travailler à plusieurs sur les mêmes instruments.": "Everything in Individual, for several people working on the same instruments.",
  "Plusieurs comptes, une seule facture": "Several accounts, a single invoice",
  "Configurations d'instruments partagées": "Shared instrument configurations",
  "Résultats et comparaisons partagés": "Shared results and comparisons",
  "Expériences d'équipe : refaire la planche d'un collègue": "Team experiments: rerun a colleague's plate",
  "Accès en lecture pour un client ou un partenaire": "Read-only access for a customer or a partner",
  "Être prévenu": "Get notified",
  "Simulation sur mesure": "Custom simulation",
  "Votre instrument, votre scène, une étude prête à présenter.": "Your instrument, your scene, a study ready to present.",
  "Pour une revue de conception, une spécification ou un choix entre deux architectures, l'étude est menée pour vous : modélisation, simulations et rapport.": "For a design review, a specification or a choice between two architectures, the study is carried out for you: modeling, simulations and report.",
  "Compromis": "Trade-offs",
  "comparer des architectures sur l'image": "compare architectures on the image",
  "Spécification": "Specification",
  "chiffrer et justifier les exigences": "quantify and justify requirements",
  "Thermique": "Thermal",
  "cas thermiques et thermoélastiques : front d'onde déformé en orbite, effet sur l'image": "thermal and thermoelastic cases: wavefront distorted in orbit, effect on the image",
  "Suivi fournisseur": "Supplier follow-up",
  "vérifier une performance annoncée": "check a stated performance",
  "Questions fréquentes": "Frequently asked questions",
  "À qui s'adresse l'abonnement ?": "Who is the subscription for?",
  "Aux professionnels : bureaux d'études, équipes instrument, startups spatiales. Une facture est émise à chaque paiement.": "Professionals: engineering firms, instrument teams, space startups. An invoice is issued for each payment.",
  "Puis-je arrêter quand je veux ?": "Can I stop whenever I want?",
  "Oui. L'abonnement s'arrête à la fin du mois payé, sans frais. Vos instruments et résultats restent consultables 12 mois.": "Yes. The subscription ends at the end of the paid month, at no cost. Your instruments and results remain viewable for 12 months.",
  "Où sont mes données ?": "Where is my data?",
  "Calculées et stockées en France. Elles ne sont visibles que par vous, et Nysa ne les consulte pas sans votre autorisation préalable.": "Computed and stored in France. Only you can see them, and Nysa does not look at them without your prior authorization.",
  "Combien de temps prend une simulation ?": "How long does a simulation take?",
  "En général une à deux minutes pour une image de 200 m × 200 m.": "Usually one to two minutes for a 200 m × 200 m image.",
  // ---- accueil : chaîne dans le bloc Méthode (07/12/2026) ----
  "luminance de la scène réelle": "radiance of the real scene",
  "éclairement solaire": "solar irradiance",
  "élévation du soleil": "sun elevation",
  "profil atmosphérique": "atmospheric profile",
  "aérosols": "aerosols",
  "vapeur d'eau, ozone": "water vapor, ozone",
  "diffraction de la pupille réelle": "diffraction of the actual pupil",
  "obstruction, araignée": "obstruction, spider",
  "front d'onde (Zernike)": "wavefront (Zernike)",
  "transmission optique": "optical transmission",
  "rendement quantique": "quantum efficiency",
  "PRNU, courant d'obscurité": "PRNU, dark current",
  "full well": "full well",
  "bruit de lecture": "read noise",
  "gain, ADC": "gain, ADC",
  "niveau noir": "black level",
  "TDI": "TDI",
  "image par bande en DN": "image per band in DN",
  "MTF, PSF, SNR": "MTF, PSF, SNR",
  "L'image simulée": "The simulated image",
  "bande par bande, en valeurs brutes, TIFF jusqu'à 32 bits": "band by band, in raw values, TIFF up to 32 bits",
  "et budget de bruit, par bande et dans toutes les directions": "and noise budget, per band and in every direction",
  "La comparaison en vidéo": "The comparison as a video",
  "2 à 4 configurations, curseur animé, prête pour une revue client": "2 to 4 configurations, animated slider, ready for a customer review",
  "Menu": "Menu",
  "Fermer le menu": "Close menu"
};

// Noms de champs enregistrés en français avec un brouillon d'instrument
// (liste « il manque… ») : libellé français → clé du dictionnaire.
var I18N_FIELD_FR = {
  "iFoV": "field.I", "Diamètre de pupille": "field.D", "Obscuration centrale": "field.E",
  "Transmission optique": "field.T", "WFE RMS": "field.W", "Largeur pixel": "field.PX",
  "Nombre de supports": "field.NSUP", "Épaisseur des supports": "field.ESUP",
  "Bruit de lecture": "field.R", "PRNU": "field.P", "Courant d'obscurité": "field.K",
  "Full well": "field.FW", "Rendement quantique": "field.QE", "Transmission du filtre": "field.T_filter",
  "Résolution ADC": "field.ADC"
};

// Messages d'erreur du serveur de simulation (main.py), écrits en français :
// DÉBUT du message → clé. On compare le début seulement, pour que le texte reste
// reconnu si le serveur change une ponctuation ou un mot de fin (c'est ce qui
// s'était produit : « … cette adresse — réessaie plus tard. » ne correspondait
// pas à la phrase attendue). Un message absent de cette table est affiché tel quel.
var I18N_API_FR = {
  "Authentification requise": "api.auth",
  "Impossible de vérifier l'abonnement": "api.sub_check",
  "Aucun abonnement actif sur ce compte": "api.sub_none",
  "Abonnement inactif": "api.sub_inactive",
  "Abonnement ou période d'essai expiré": "api.sub_expired",
  "Trop de simulations depuis cette adresse": "api.rate_ip",
  "Trop de simulations depuis ce compte": "api.rate_account",
  "Trop de requêtes depuis ce compte": "api.rate_requests",
  "Accès réservé à l'administrateur": "api.admin_only",
  "Électronique non renseignée : ouvrez l'instrument": "api.electronics",
  "Limite hebdomadaire atteinte": "api.weekly_limit"
};

// ============================================================================
// Moteur — rien à modifier en dessous pour ajouter ou corriger un texte.
// ============================================================================
(function(){
  function stored(){ try { return localStorage.getItem(I18N_STORAGE_KEY); } catch(e){ return null; } }
  function store(v){ try { localStorage.setItem(I18N_STORAGE_KEY, v); } catch(e){ /* navigation privée stricte */ } }

  // ?lang=en ou ?lang=fr dans l'adresse : choix mémorisé, puis retiré de l'adresse.
  var fromUrl = null;
  try {
    var params = new URLSearchParams(window.location.search);
    var q = (params.get("lang") || "").toLowerCase();
    if(I18N_LANGS.indexOf(q) >= 0){
      fromUrl = q; store(q);
      params.delete("lang");
      var rest = params.toString();
      window.history.replaceState(null, "", window.location.pathname + (rest ? "?" + rest : "") + window.location.hash);
    }
  } catch(e){ /* adresse non lisible : on garde la langue mémorisée */ }

  var saved = stored();
  var lang = fromUrl || (I18N_LANGS.indexOf(saved) >= 0 ? saved : I18N_DEFAULT);

  // Langue à fichier séparé : ses textes arrivent par i18n/<code>.js, chargé ici
  // avant la suite de la page (même dossier que ce fichier).
  var EXTRA_KEYS = {}, EXTRA_TEXT = {};
  window.nysaAddLang = function(code, keys, texts){
    if(code !== lang) return;
    EXTRA_KEYS = keys || {}; EXTRA_TEXT = texts || {};
  };
  if(I18N_EXTRA[lang]){
    var me = document.currentScript && document.currentScript.src;
    var base = me ? me.replace(/[^\/]*$/, "") : "";
    document.write('<script src="' + base + 'i18n/' + lang + '.js"><\/script>');
  }
  // Tant que le basculement n'a pas eu lieu, seul un choix explicite par
  // ?lang= active l'anglais : un visiteur ordinaire reste en français.
  var explicit = !!fromUrl || (I18N_LANGS.indexOf(saved) >= 0);
  // Langue choisie par l'adresse (?lang=) : pour un utilisateur connecté, elle
  // devient sa préférence au lieu d'être remplacée par celle-ci (cf. requireAuth).
  window.__nysaLangFromUrl = !!fromUrl;

  window.nysaLang = function(){ return lang; };
  window.nysaLocale = function(){ return lang === "fr" ? "fr-FR" : (I18N_EXTRA[lang] || "en-GB"); };

  var missing = {};
  window.t = function(key, vars){
    var entry = I18N[key];
    var s = null;
    if(EXTRA_KEYS[key] != null) s = EXTRA_KEYS[key];
    else if(entry) s = entry[lang] != null ? entry[lang] : (entry.en != null ? entry.en : entry.fr);
    if(s == null){
      if(!missing[key]){ missing[key] = true; console.warn("Texte manquant dans i18n.js :", key); }
      return key;
    }
    if(vars){
      s = s.replace(/\{(\w+)\}/g, function(m, name){ return vars[name] != null ? vars[name] : m; });
    }
    return s;
  };

  // Nom de scène : la base enregistre le nom français (« Ville », « Port »…).
  window.tScene = function(name){
    return (name != null && I18N["scene." + name]) ? t("scene." + name) : name;
  };
  // Nom de bande : le serveur les nomme en français (« Rouge », « Vert », « Bleu »).
  window.tBand = function(name){
    return (name != null && I18N["band." + name]) ? t("band." + name) : name;
  };
  // Nom d'un champ manquant d'un brouillon : enregistré en français avec
  // l'instrument. La table I18N_FIELD_FR (libellé français → clé) sera
  // remplie avec la traduction de la page de création d'instrument.
  window.tField = function(frLabel){
    if(lang === "fr" || !frLabel) return frLabel;
    var key = I18N_FIELD_FR[frLabel];
    if(key) return t(key);
    // « courbe spectrale (rendement quantique) » : le libellé entre parenthèses est en minuscules.
    var m = /^courbe spectrale \((.+)\)$/.exec(frLabel);
    if(m){
      var inner = m[1];
      for(var fr in I18N_TEXT){ if(fr.toLowerCase() === inner){ inner = txq(fr).toLowerCase(); break; } }
      return t("field.spectral_curve", { label: inner });
    }
    return txq(frLabel);
  };

  // Texte repéré par sa version française (table I18N_TEXT).
  var missingTx = {};
  function fillVars(s, vars){
    return vars ? s.replace(/\{(\w+)\}/g, function(m, name){ return vars[name] != null ? vars[name] : m; }) : s;
  }
  window.tx = function(fr, vars){
    var s = fr;
    if(lang !== "fr" && fr){
      var en = EXTRA_TEXT[fr] != null ? EXTRA_TEXT[fr] : I18N_TEXT[fr];
      if(en != null) s = en;
      else if(!missingTx[fr]){ missingTx[fr] = true; console.warn("Texte manquant dans i18n.js (I18N_TEXT) :", fr); }
    }
    return fillVars(s, vars);
  };
  // Même chose, sans avertissement : unités et valeurs souvent identiques dans les deux langues.
  window.txq = function(fr){
    if(lang === "fr" || !fr) return fr;
    if(EXTRA_TEXT[fr] != null) return EXTRA_TEXT[fr];
    return I18N_TEXT[fr] != null ? I18N_TEXT[fr] : fr;
  };
  // Même chose, pour un attribut HTML écrit entre apostrophes.
  window.txa = function(fr, vars){
    return tx(fr, vars).replace(/&/g, "&amp;").replace(/'/g, "&#39;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  };

  // 12/10/2026 : échappe un texte venant de l'utilisateur (nom d'instrument, cas WFE, valeur importée…) avant de
  // l'insérer dans du HTML construit en texte, que ce soit entre balises ou dans un attribut entre apostrophes
  // ou guillemets. Sans cela, un nom contenant une balise s'exécutait (surtout via l'import d'un fichier).
  window.escH = function(v){
    return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  };

  // Message d'erreur du serveur : traduit s'il est connu, sinon affiché tel quel.
  window.tApi = function(msg){
    if(typeof msg !== "string") return msg;
    for(var prefix in I18N_API_FR){
      if(msg.indexOf(prefix) === 0) return t(I18N_API_FR[prefix]);
    }
    if(msg.indexOf("Jeton invalide ou expiré") === 0 || msg.indexOf("Impossible de vérifier le jeton") === 0) return t("api.token");
    return msg;
  };

  // Applique les textes aux éléments marqués. Sans effet sur le reste de la page.
  window.applyI18n = function(root){
    root = root || document;
    var each = function(sel, fn){ Array.prototype.forEach.call(root.querySelectorAll(sel), fn); };
    each("[data-i18n]",       function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
    each("[data-i18n-ph]",    function(el){ el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))); });
    each("[data-i18n-title]", function(el){ el.setAttribute("title", t(el.getAttribute("data-i18n-title"))); });
    each("[data-i18n-aria]",  function(el){ el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    each("[data-i18n-alt]",   function(el){ el.setAttribute("alt", t(el.getAttribute("data-i18n-alt"))); });
    // data-tx : le texte français de l'élément sert de repère (table I18N_TEXT).
    each("[data-tx]",         function(el){ el.textContent = tx(el.textContent.replace(/\s+/g, " ").trim()); });
    each("[data-tx-ph]",      function(el){ el.setAttribute("placeholder", tx(el.getAttribute("placeholder"))); });
    each("[data-tx-aria]",    function(el){ el.setAttribute("aria-label", tx(el.getAttribute("aria-label"))); });
    each("[data-tx-title]",   function(el){ el.setAttribute("title", tx(el.getAttribute("title"))); });
    // data-i18n-html : texte contenant une mise en forme (uniquement des textes de ce fichier).
    each("[data-i18n-html]",  function(el){ el.innerHTML = t(el.getAttribute("data-i18n-html")); });
  };

  // Mémorise une langue sans recharger la page (inscription, connexion).
  window.nysaStoreLang = function(code){
    if(I18N_LANGS.indexOf(code) >= 0) store(code);
  };

  // Change de langue : mémorise le choix, l'enregistre comme préférence du
  // compte si un utilisateur est connecté, puis recharge la page pour que
  // tous les textes construits en JavaScript repartent dans la bonne langue.
  window.setNysaLang = async function(next, onState){
    if(I18N_LANGS.indexOf(next) < 0 || next === lang) return;
    var say = function(s){ if(onState) onState(s); };
    say("saving");
    var ok = true;
    try {
      if(typeof supabaseClient !== "undefined" && supabaseClient.auth && supabaseClient.auth.updateUser){
        var res = await supabaseClient.auth.getSession();
        if(res && res.data && res.data.session){
          // On attend la vraie confirmation, 8 secondes au plus.
          var up = await Promise.race([
            supabaseClient.auth.updateUser({ data: { lang: next } }),
            new Promise(function(r){ setTimeout(function(){ r({ error: "timeout" }); }, 8000); })
          ]);
          ok = !(up && up.error);
        }
      }
    } catch(e){ ok = false; console.warn("Préférence de langue non enregistrée :", e); }
    // Avec une fonction de retour (paramètres) : en cas d'échec, on reste dans la langue actuelle.
    // Sans (sélecteur EN / FR du haut) : on mémorise la langue et on recharge quand même.
    if(!ok && onState){ say("error"); return; }
    store(next);
    say("saved");
    setTimeout(function(){ window.location.reload(); }, onState ? 600 : 0);
  };

  // Petits drapeaux (dessinés ici, rien n'est chargé d'un service extérieur ; les drapeaux en émoji
  // ne s'affichent pas sous Windows). Anglais : drapeau britannique.
  var FLAGS = {
    fr: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 3 2'><rect width='1' height='2' fill='#0055A4'/><rect x='1' width='1' height='2' fill='#fff'/><rect x='2' width='1' height='2' fill='#EF4135'/></svg>",
    de: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 5 3'><rect width='5' height='1' fill='#000'/><rect y='1' width='5' height='1' fill='#DD0000'/><rect y='2' width='5' height='1' fill='#FFCE00'/></svg>",
    es: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 3 2'><rect width='3' height='2' fill='#AA151B'/><rect y='0.5' width='3' height='1' fill='#F1BF00'/></svg>",
    it: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 3 2'><rect width='1' height='2' fill='#009246'/><rect x='1' width='1' height='2' fill='#fff'/><rect x='2' width='1' height='2' fill='#CE2B37'/></svg>",
    en: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 40'><rect width='60' height='40' fill='#012169'/><path d='M0 0L60 40M60 0L0 40' stroke='#fff' stroke-width='8'/><path d='M0 0L60 40M60 0L0 40' stroke='#C8102E' stroke-width='3'/><path d='M30 0V40M0 20H60' stroke='#fff' stroke-width='13'/><path d='M30 0V40M0 20H60' stroke='#C8102E' stroke-width='8'/></svg>"
  };
  window.nysaFlagSrc = function(code){ return "data:image/svg+xml," + encodeURIComponent(FLAGS[code] || FLAGS.en); };

  // Sélecteur EN / FR : inséré dans tout élément portant data-lang-switch.
  function mountSwitch(){
    if(!I18N_SWITCH && !explicit) return;
    Array.prototype.forEach.call(document.querySelectorAll("[data-lang-switch]"), function(host){
      host.textContent = "";
      host.classList.add("langswitch");
      host.setAttribute("role", "group");
      host.setAttribute("aria-label", t("lang.switch.label"));
      // Plus de deux langues : un menu déroulant (la rangée de boutons serait trop large).
      if(I18N_LANGS.length > 2){
        var sel = document.createElement("select");
        sel.setAttribute("aria-label", t("lang.switch.label"));
        I18N_LANGS.forEach(function(code){
          var o = document.createElement("option");
          o.value = code; o.textContent = code.toUpperCase() + " · " + t("lang." + code);
          if(code === lang) o.selected = true;
          sel.appendChild(o);
        });
        sel.addEventListener("change", function(){ setNysaLang(sel.value); });
        var cur = document.createElement("img");
        cur.src = window.nysaFlagSrc(lang); cur.alt = ""; cur.width = 16; cur.height = 11;
        host.appendChild(cur); host.appendChild(sel);
        return;
      }
      I18N_LANGS.forEach(function(code){
        var b = document.createElement("button");
        b.type = "button";
        var flag = document.createElement("img");
        flag.src = window.nysaFlagSrc(code); flag.alt = ""; flag.width = 16; flag.height = 11;
        b.appendChild(flag);
        b.appendChild(document.createTextNode(code.toUpperCase()));
        b.setAttribute("aria-pressed", code === lang ? "true" : "false");
        b.addEventListener("click", function(){ setNysaLang(code); });
        host.appendChild(b);
      });
    });
  }

  var css = document.createElement("style");
  css.textContent =
    // La page reste invisible le temps d'appliquer la langue : pas d'éclair de texte dans l'autre langue.
    "html.i18n-pending body{visibility:hidden}"+
    "[data-lang-switch]:empty{display:none}"+   // sélecteur masqué : il ne prend aucune place
    ".langswitch{display:inline-flex;gap:2px;font-family:var(--mono,monospace);font-size:12px;letter-spacing:.04em}"+
    ".langswitch button{background:transparent;border:1px solid transparent;border-radius:4px;padding:3px 7px;"+
      "color:var(--muted-2,#8497AA);cursor:pointer;font:inherit;display:inline-flex;align-items:center;gap:6px}"+
    ".langswitch img{border-radius:2px;display:block}"+
    ".langswitch button:hover{color:var(--paper,#C4D6D4)}"+
    ".langswitch button[aria-pressed='true']{color:var(--paper,#C4D6D4);border-color:var(--line,#2E4152)}"+
    ".langswitch{align-items:center}"+
    ".langswitch select{font:inherit;color:var(--paper,#C4D6D4);background:transparent;border:1px solid var(--line,#2E4152);border-radius:4px;padding:3px 6px;cursor:pointer;margin-left:6px}";
  document.head.appendChild(css);

  document.documentElement.lang = lang;
  var html = document.documentElement;
  html.classList.add("i18n-pending");
  var done = false;
  function ready(){
    if(done) return; done = true;
    try {
      applyI18n(document); mountSwitch();
      // Meta description : suit la langue choisie (l'anglais reste la version indexée par défaut).
      var md = document.getElementById("metaDesc");
      if(md && lang === "fr" && md.getAttribute("data-fr")) md.setAttribute("content", md.getAttribute("data-fr"));
    }
    finally { html.classList.remove("i18n-pending"); }
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready);
  else ready();
  setTimeout(ready, 1500);   // filet de sécurité : la page ne reste jamais masquée
})();
