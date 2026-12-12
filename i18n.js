(function () {
  var STORAGE_KEY = 'vonyx_lang';
  var root = document.documentElement;

  var DICT = {
    fr: {
      // Meta
      'meta.home.title': 'Vonyx — Calendrier Intelligent & Rappels',
      'meta.home.description': 'Vonyx est un calendrier moderne et intelligent pour gérer vos événements, plannings de travail, listes partagées et rappels exacts.',
      'meta.privacy.title': 'Politique de Confidentialité — Vonyx',
      'meta.privacy.description': "Politique de confidentialité et protection des données personnelles de l'application Vonyx.",
      'meta.delete.title': 'Suppression de Compte & Données — Vonyx',
      'meta.delete.description': "Page officielle de demande de suppression de compte et de données personnelles de l'application Vonyx.",

      // Shared header & footer
      'nav.aria': 'Navigation principale',
      'nav.home': 'Accueil',
      'nav.features': 'Fonctionnalités',
      'nav.privacy': 'Confidentialité',
      'nav.delete': 'Suppression',
      'theme.dark': '☾ Sombre',
      'theme.light': '☀ Clair',
      'theme.aria.toLight': 'Activer le mode clair',
      'theme.aria.toDark': 'Activer le mode sombre',
      'lang.aria': 'Passer le site en anglais',
      'footer.rights': '© 2026 Vonyx. Tous droits réservés.',
      'footer.privacy': 'Politique de Confidentialité',
      'footer.delete': 'Suppression de compte',
      'back.home': "← Retour à l'accueil",

      // Home Hero & Interactive Preview
      'home.hero.titleHtml': 'Votre planning, <span class="hero-accent">calé sur vos vrais rythmes.</span>',
      'home.hero.lead': 'Un calendrier pensé pour les horaires décalés, les listes partagées et les rappels fiables — synchronisé en temps réel et utilisable hors-ligne.',
      'home.hero.openWeb': 'Ouvrir Vonyx Web',
      'home.preview.aria': 'Aperçu interactif des cycles Vonyx',
      'home.preview.month': 'Décembre 2026',
      'home.preview.cycleGroupAria': 'Mode de cycle de travail',
      'home.preview.cycleWeek': 'Lun–Ven',
      'home.preview.stripAria': 'Rythme hebdomadaire',
      'home.day.mon': 'Lun',
      'home.day.tue': 'Mar',
      'home.day.wed': 'Mer',
      'home.day.thu': 'Jeu',
      'home.day.fri': 'Ven',
      'home.day.sat': 'Sam',
      'home.day.sun': 'Dim',
      'home.cycle.4-2.label': 'Poste matin · Équipe A',
      'home.cycle.4-2.meta': 'Cycle 4 on / 2 off · Alarme 07:30',
      'home.cycle.3-3.label': 'Rotation 12h · Équipe A',
      'home.cycle.3-3.meta': 'Cycle 3 on / 3 off · Alarme 07:30',
      'home.cycle.week.label': 'Semaine bureau · Projet',
      'home.cycle.week.meta': 'Lundi à vendredi · Alarme 08:30',
      'home.agenda.workNote': 'Travail',
      'home.agenda.familyTitle': 'Déjeuner Famille',
      'home.agenda.familyMeta': 'Liste partagée · Accès restreint',
      'home.agenda.todayNote': "Aujourd'hui",
      'home.agenda.videoTitle': 'Point Visio Équipe',
      'home.agenda.videoMeta': 'Lien Teams détecté · Ouverture 1 tap',
      'home.agenda.videoNote': 'Visio',
      'home.agenda.allDay': 'Journée',
      'home.agenda.birthdayTitle': 'Anniversaire Camille',
      'home.agenda.birthdayMeta': 'Rappel 09:00 · Message prêt',

      // Home Features
      'home.features.heading': 'Conçu pour le terrain, les cycles et le hors-ligne.',
      'home.features.lead': 'Chaque rendez-vous reste disponible localement sur Android et synchronisé sur le Web sans configuration complexe.',
      'home.features.gdprLink': 'Lire nos engagements RGPD →',
      'home.features.f1.title': 'Vues Mois, Semaine et cycles modulaires',
      'home.features.f1.body': 'Passez de la grille mensuelle à la matrice horaire Web, gérez des cycles N jours ON / M jours OFF, sautez les week-ends et excluez une date en un appui.',
      'home.features.f2.title': 'Listes collaboratives et visibilité ciblée',
      'home.features.f2.body': 'Rejoignez une liste via un code à 6 caractères et restreignez certains événements sensibles à quelques membres seulement.',
      'home.features.f3.title': 'Widgets Android natifs',
      'home.features.f3.body': "Consultez votre grille mensuelle 4×4 avec pastilles couleur, l'agenda défilant ou le décompte du jour directement depuis votre écran d'accueil.",
      'home.features.f4.title': 'Rappels exacts, ICS et anniversaires',
      'home.features.f4.body': 'Recevez vos alarmes précises et notifications push, importez vos calendriers ICS et envoyez vos vœux par SMS ou WhatsApp en un geste.',

      // Privacy Policy
      'privacy.updated': 'Dernière mise à jour : 2 septembre 2026',
      'privacy.title': 'Politique de Confidentialité de Vonyx',
      'privacy.s1.title': '1. Introduction',
      'privacy.s1.bodyHtml': "L'application mobile <strong>Vonyx</strong> s'engage à respecter votre vie privée et à garantir la sécurité de vos données personnelles. Cette politique détaille la nature des informations que nous collectons, la manière dont elles sont traitées et vos droits en tant qu'utilisateur conformément au Règlement Général sur la Protection des Données (RGPD).",
      'privacy.s2.title': '2. Données Personnelles Collectées',
      'privacy.s2.intro': "Dans le cadre de l'utilisation de Vonyx, nous collectons uniquement les données strictement nécessaires au bon fonctionnement du service :",
      'privacy.s2.li1Html': "<strong>Informations de compte :</strong> Votre adresse e-mail, prénom, nom et photo de profil lorsque vous vous connectez avec votre compte Google (Google Sign-In) ou lors de la création d'un compte avec mot de passe.",
      'privacy.s2.li2Html': "<strong>Données de calendrier et de listes :</strong> Les titres, dates, horaires, descriptions, catégories, cycles de récurrence et listes partagées que vous créez dans l'application.",
      'privacy.s2.li3Html': "<strong>Token de notification push (FCM) :</strong> Un jeton technique d'appareil délivré par Firebase Cloud Messaging (Google) pour vous transmettre vos rappels d'événements et alertes de listes collaboratives.",
      'privacy.s2.li4Html': "<strong>Accès aux contacts (Optionnel) :</strong> L'accès aux contacts de votre appareil est utilisé exclusivement lorsque vous choisissez manuellement d'importer une date d'anniversaire. Aucun contact n'est collecté ni stocké sur nos serveurs sans votre action explicite.",
      'privacy.s3.title': '3. Finalités du Traitement des Données',
      'privacy.s3.intro': 'Les informations collectées sont utilisées pour :',
      'privacy.s3.li1': 'Assurer la synchronisation temps réel de vos événements et plannings entre vos différents appareils.',
      'privacy.s3.li2': "Permettre la collaboration au sein des listes d'événements partagées entre membres invités.",
      'privacy.s3.li3': 'Envoyer les notifications de rappels locaux et push aux horaires configurés.',
      'privacy.s4.title': '4. Partage et Sécurité des Données',
      'privacy.s4.introHtml': '<strong>Nous ne vendons, ne louons et ne partageons aucune de vos données personnelles à des fins publicitaires ou commerciales.</strong>',
      'privacy.s4.li1Html': "<strong>Chiffrement des transmissions :</strong> Toutes les communications entre l'application Vonyx et nos serveurs sont intégralement chiffrées via <strong>HTTPS / TLS 1.3</strong>.",
      'privacy.s4.li2Html': "<strong>Sécurité des mots de passe :</strong> Les mots de passe sont hachés de manière irréversible avec l'algorithme robuste <strong>Argon2id</strong>.",
      'privacy.s4.li3Html': "<strong>Sous-traitants techniques :</strong> Nous faisons appel à <em>Google Firebase Cloud Messaging</em> pour la distribution des notifications push et à <em>Google OAuth</em> pour l'authentification sécurisée.",
      'privacy.s5.title': '5. Conservation et Suppression de vos Données',
      'privacy.s5.bodyHtml': 'Vos données sont conservées aussi longtemps que votre compte reste actif. Vous pouvez à tout moment demander la suppression définitive et intégrale de votre compte et de l\'ensemble de vos événements et listes associées directement depuis les paramètres de l\'application ou en ligne via notre <a href="delete-account.html"><strong>page de demande de suppression de compte</strong></a>.',
      'privacy.s6.title': '6. Contact & Délégué à la Protection des Données',
      'privacy.s6.intro': "Pour toute question ou exercice de vos droits d'accès, de rectification ou d'effacement, vous pouvez nous contacter :",
      'privacy.s6.emailHtml': '<strong>E-mail :</strong> <a href="mailto:support@vonyx.app">support@vonyx.app</a>',

      // Delete Account Page
      'delete.badge': 'RGPD & Conformité Google Play',
      'delete.title': 'Suppression de compte et de données personnelles',
      'delete.intro': "Conformément au Règlement Général sur la Protection des Données (RGPD) et aux règles du Google Play Store, vous disposez d'un droit total à l'effacement de votre compte et de l'ensemble de vos données.",
      'delete.s1.title': 'Quelles sont les données supprimées ?',
      'delete.s1.intro': 'La confirmation de la suppression entraîne la destruction définitive et irréversible de :',
      'delete.s1.li1Html': '<strong>Profil &amp; Identifiants :</strong> Votre nom, prénom, photo et adresse e-mail associés au compte.',
      'delete.s1.li2Html': '<strong>Calendrier &amp; Événements :</strong> Tous les événements, rappels, récurrences et notes personnels créés.',
      'delete.s1.li3Html': '<strong>Listes collaboratives :</strong> Votre adhésion aux listes partagées ainsi que les listes dont vous êtes propriétaire.',
      'delete.s1.li4Html': "<strong>Notifications :</strong> Vos jetons d'appareil Firebase Cloud Messaging (FCM) permettant de recevoir des rappels.",
      'delete.s1.noteHtml': "<em>Note : Aucune de ces données n'est conservée à des fins statistiques ou commerciales après la suppression.</em>",
      'delete.s2.title': "Méthode 1 : Directement depuis l'application mobile Vonyx",
      'delete.s2.intro': "Si vous avez accès à votre téléphone, la suppression est instantanée depuis l'application :",
      'delete.s2.step1Html': "Ouvrez l'application <strong>Vonyx</strong> sur votre téléphone.",
      'delete.s2.step2Html': "Accédez à l'onglet <strong>Préférences</strong> (icône engrenage).",
      'delete.s2.step3Html': 'Faites défiler jusqu\'à la section rouge <strong>Zone de danger</strong> et touchez <strong>Supprimer mon compte</strong>.',
      'delete.s2.step4Html': "Confirmez l'opération dans la boîte de dialogue. Votre session et vos données sont immédiatement purgées.",
      'delete.s3.title': 'Méthode 2 : Formulaire de suppression en ligne',
      'delete.s3.intro': "Si vous avez désinstallé l'application, vous pouvez demander la suppression immédiate via ce formulaire :",
      'delete.form.emailLabel': 'Votre adresse e-mail de compte Vonyx *',
      'delete.form.emailPlaceholder': 'nom@exemple.com',
      'delete.form.passwordLabel': 'Mot de passe (comptes créés par e-mail / mot de passe) *',
      'delete.form.passwordPlaceholder': 'Votre mot de passe Vonyx',
      'delete.form.googleHintHtml': 'Pour les comptes connectés via <strong>Google Sign-In</strong>, connectez-vous simplement sur <a href="https://vonyx.sysyy.fr"><strong>Vonyx Web</strong></a> (Préférences &gt; Supprimer mon compte) ou écrivez à <a href="mailto:support@vonyx.app"><strong>support@vonyx.app</strong></a> pour une suppression vérifiée.',
      'delete.form.confirmLabel': "Je confirme vouloir supprimer définitivement mon compte Vonyx et l'ensemble de mes données associées. Cette action est irréversible.",
      'delete.form.submit': 'Demander la suppression définitive',
      'delete.form.submitting': 'Traitement en cours...',
      'delete.status.successLabel': 'Succès :',
      'delete.status.successDefault': 'Votre demande de suppression a été traitée avec succès.',
      'delete.status.errorLabel': 'Erreur :',
      'delete.status.errorDefault': 'Impossible de traiter la demande.',
      'delete.status.networkLabel': 'Erreur réseau :',
      'delete.status.networkMessage': 'Impossible de joindre le serveur. Vous pouvez également nous contacter directement à support@vonyx.app.',
      'delete.s4.title': 'Suppression partielle de données (sans supprimer votre compte)',
      'delete.s4.intro': "Vous pouvez à tout moment demander ou effectuer la suppression d'une partie de vos données personnelles sans supprimer votre compte utilisateur Vonyx :",
      'delete.s4.li1Html': "<strong>Suppression d'événements :</strong> Dans l'application, touchez un événement dans votre calendrier puis appuyez sur l'icône de suppression pour le détruire définitivement du serveur et de votre appareil.",
      'delete.s4.li2Html': '<strong>Suppression de listes partagées :</strong> Dans l\'onglet "Mes Listes", vous pouvez supprimer une liste que vous possédez ou vous retirer d\'une liste partagée à tout moment.',
      'delete.s4.li3Html': "<strong>Désactivation des rappels :</strong> Dans l'onglet Préférences &gt; Notifications, vous pouvez révoquer vos autorisations de rappels et purger les jetons d'appareil.",
      'delete.s4.li4Html': '<strong>Demande spécifique par e-mail :</strong> Pour toute purge sélective d\'historique, écrivez à <a href="mailto:support@vonyx.app?subject=Demande%20de%20suppression%20partielle%20de%20donn%C3%A9es"><strong>support@vonyx.app</strong></a> en précisant votre e-mail et les éléments à effacer.',
      'delete.s5.title': 'Contact Support & DPO',
      'delete.s5.intro': "Vous pouvez également adresser toute demande relative à vos données personnelles à notre équipe à l'adresse ci-dessous :",
      'delete.s5.delay': 'Délai de traitement maximal : 48 heures ouvrées.',
    },

    en: {
      // Meta
      'meta.home.title': 'Vonyx — Smart Calendar & Reminders',
      'meta.home.description': 'Vonyx is a modern smart calendar designed for rotating shifts, shared lists, ICS feeds, and exact reminders — synced in real time and usable offline.',
      'meta.privacy.title': 'Privacy Policy — Vonyx',
      'meta.privacy.description': 'Privacy policy and personal data protection commitments for the Vonyx application.',
      'meta.delete.title': 'Account & Data Deletion — Vonyx',
      'meta.delete.description': 'Official page to request deletion of your Vonyx account and personal data.',

      // Shared header & footer
      'nav.aria': 'Primary navigation',
      'nav.home': 'Home',
      'nav.features': 'Features',
      'nav.privacy': 'Privacy',
      'nav.delete': 'Delete account',
      'theme.dark': '☾ Dark',
      'theme.light': '☀ Light',
      'theme.aria.toLight': 'Switch to light mode',
      'theme.aria.toDark': 'Switch to dark mode',
      'lang.aria': 'Switch site to French',
      'footer.rights': '© 2026 Vonyx. All rights reserved.',
      'footer.privacy': 'Privacy Policy',
      'footer.delete': 'Account deletion',
      'back.home': '← Back to home',

      // Home Hero & Interactive Preview
      'home.hero.titleHtml': 'Your schedule, <span class="hero-accent">built around your real rhythms.</span>',
      'home.hero.lead': 'A calendar crafted for rotating shifts, shared lists, and reliable reminders — synced in real time and always ready offline.',
      'home.hero.openWeb': 'Open Vonyx Web',
      'home.preview.aria': 'Interactive Vonyx shift cycles preview',
      'home.preview.month': 'December 2026',
      'home.preview.cycleGroupAria': 'Work cycle mode',
      'home.preview.cycleWeek': 'Mon–Fri',
      'home.preview.stripAria': 'Weekly schedule strip',
      'home.day.mon': 'Mon',
      'home.day.tue': 'Tue',
      'home.day.wed': 'Wed',
      'home.day.thu': 'Thu',
      'home.day.fri': 'Fri',
      'home.day.sat': 'Sat',
      'home.day.sun': 'Sun',
      'home.cycle.4-2.label': 'Morning shift · Team A',
      'home.cycle.4-2.meta': '4 on / 2 off cycle · Alarm 07:30',
      'home.cycle.3-3.label': '12h rotation · Team A',
      'home.cycle.3-3.meta': '3 on / 3 off cycle · Alarm 07:30',
      'home.cycle.week.label': 'Office week · Project',
      'home.cycle.week.meta': 'Monday to Friday · Alarm 08:30',
      'home.agenda.workNote': 'Work',
      'home.agenda.familyTitle': 'Family Lunch',
      'home.agenda.familyMeta': 'Shared list · Restricted access',
      'home.agenda.todayNote': 'Today',
      'home.agenda.videoTitle': 'Team Video Sync',
      'home.agenda.videoMeta': 'Teams link detected · 1-tap join',
      'home.agenda.videoNote': 'Video',
      'home.agenda.allDay': 'All day',
      'home.agenda.birthdayTitle': "Camille's Birthday",
      'home.agenda.birthdayMeta': '09:00 reminder · Message ready',

      // Home Features
      'home.features.heading': 'Built for the field, rotating cycles, and offline life.',
      'home.features.lead': 'Every event stays available locally on Android and synced on the Web with zero complex setup.',
      'home.features.gdprLink': 'Read our GDPR commitments →',
      'home.features.f1.title': 'Month, Week views & modular cycles',
      'home.features.f1.body': 'Switch from the monthly grid to the Web hourly matrix, run N days ON / M days OFF cycles, skip weekends, and exclude single dates in one tap.',
      'home.features.f2.title': 'Collaborative lists & targeted visibility',
      'home.features.f2.body': 'Join any shared list with a 6-character code and restrict sensitive events to selected members only.',
      'home.features.f3.title': 'Native Android widgets',
      'home.features.f3.body': 'Check your 4×4 monthly grid with color dots, scrollable agenda, or daily countdown straight from your home screen.',
      'home.features.f4.title': 'Exact reminders, ICS & birthdays',
      'home.features.f4.body': 'Get precise alarms and push notifications, import ICS calendars, and send birthday wishes via SMS or WhatsApp in a single tap.',

      // Privacy Policy
      'privacy.updated': 'Last updated: September 2, 2026',
      'privacy.title': 'Vonyx Privacy Policy',
      'privacy.s1.title': '1. Introduction',
      'privacy.s1.bodyHtml': 'The <strong>Vonyx</strong> application is committed to respecting your privacy and safeguarding your personal data. This policy explains what information we collect, how it is processed, and your rights under the General Data Protection Regulation (GDPR).',
      'privacy.s2.title': '2. Personal Data Collected',
      'privacy.s2.intro': 'When you use Vonyx, we collect only the data strictly required to operate the service:',
      'privacy.s2.li1Html': '<strong>Account information:</strong> Your email address, first name, last name, and profile photo when signing in with Google (Google Sign-In) or creating an email/password account.',
      'privacy.s2.li2Html': '<strong>Calendar and list data:</strong> The titles, dates, times, descriptions, categories, recurrence cycles, and shared lists you create in the app.',
      'privacy.s2.li3Html': '<strong>Push notification token (FCM):</strong> A technical device token issued by Firebase Cloud Messaging (Google) to deliver event reminders and shared list alerts.',
      'privacy.s2.li4Html': '<strong>Contacts access (Optional):</strong> Access to your device contacts is used exclusively when you manually choose to import a birthday. No contacts are collected or stored on our servers without your explicit action.',
      'privacy.s3.title': '3. Purposes of Data Processing',
      'privacy.s3.intro': 'Collected information is used to:',
      'privacy.s3.li1': 'Keep your events and schedules synchronized in real time across your devices.',
      'privacy.s3.li2': 'Enable real-time collaboration inside shared event lists between invited members.',
      'privacy.s3.li3': 'Deliver local and push reminder notifications at your configured times.',
      'privacy.s4.title': '4. Data Sharing & Security',
      'privacy.s4.introHtml': '<strong>We never sell, rent, or share your personal data for advertising or commercial purposes.</strong>',
      'privacy.s4.li1Html': '<strong>Encrypted transport:</strong> All communication between Vonyx and our servers is encrypted end-to-end over <strong>HTTPS / TLS 1.3</strong>.',
      'privacy.s4.li2Html': '<strong>Password security:</strong> Passwords are irreversibly hashed using the robust <strong>Argon2id</strong> algorithm.',
      'privacy.s4.li3Html': '<strong>Technical subprocessors:</strong> We rely on <em>Google Firebase Cloud Messaging</em> for push delivery and <em>Google OAuth</em> for secure sign-in.',
      'privacy.s5.title': '5. Data Retention & Deletion',
      'privacy.s5.bodyHtml': 'Your data is kept only as long as your account remains active. You may request permanent, complete deletion of your account and all associated events and lists at any time from the app settings or online via our <a href="delete-account.html"><strong>account deletion request page</strong></a>.',
      'privacy.s6.title': '6. Contact & Data Protection Officer',
      'privacy.s6.intro': 'For any question or to exercise your rights of access, rectification, or erasure, please contact us:',
      'privacy.s6.emailHtml': '<strong>Email:</strong> <a href="mailto:support@vonyx.app">support@vonyx.app</a>',

      // Delete Account Page
      'delete.badge': 'GDPR & Google Play Compliance',
      'delete.title': 'Account & Personal Data Deletion',
      'delete.intro': 'In accordance with the General Data Protection Regulation (GDPR) and Google Play Store policies, you have the full right to permanently erase your account and all associated data.',
      'delete.s1.title': 'What data is deleted?',
      'delete.s1.intro': 'Confirming deletion permanently and irreversibly destroys:',
      'delete.s1.li1Html': '<strong>Profile &amp; Credentials:</strong> Your name, profile photo, and email address tied to the account.',
      'delete.s1.li2Html': '<strong>Calendar &amp; Events:</strong> All personal events, reminders, recurrence rules, and notes you created.',
      'delete.s1.li3Html': '<strong>Shared Lists:</strong> Your membership in shared lists as well as any lists you own.',
      'delete.s1.li4Html': '<strong>Notifications:</strong> Your Firebase Cloud Messaging (FCM) device tokens used for reminders.',
      'delete.s1.noteHtml': '<em>Note: None of this data is retained for analytics or commercial purposes after deletion.</em>',
      'delete.s2.title': 'Method 1: Directly from the Vonyx mobile app',
      'delete.s2.intro': 'If you still have access to your phone, deletion is instant inside the app:',
      'delete.s2.step1Html': 'Open the <strong>Vonyx</strong> app on your phone.',
      'delete.s2.step2Html': 'Go to the <strong>Settings</strong> tab (gear icon).',
      'delete.s2.step3Html': 'Scroll to the red <strong>Danger Zone</strong> section and tap <strong>Delete my account</strong>.',
      'delete.s2.step4Html': 'Confirm in the dialog. Your session and data are immediately purged.',
      'delete.s3.title': 'Method 2: Online deletion form',
      'delete.s3.intro': 'If you already uninstalled the app, you can request immediate deletion using this form:',
      'delete.form.emailLabel': 'Your Vonyx account email address *',
      'delete.form.emailPlaceholder': 'name@example.com',
      'delete.form.passwordLabel': 'Password (email / password accounts) *',
      'delete.form.passwordPlaceholder': 'Your Vonyx password',
      'delete.form.googleHintHtml': 'For accounts signed in with <strong>Google Sign-In</strong>, simply log in on <a href="https://vonyx.sysyy.fr"><strong>Vonyx Web</strong></a> (Settings &gt; Delete my account) or email <a href="mailto:support@vonyx.app"><strong>support@vonyx.app</strong></a> for verified removal.',
      'delete.form.confirmLabel': 'I confirm that I want to permanently delete my Vonyx account and all associated data. This action is irreversible.',
      'delete.form.submit': 'Request permanent deletion',
      'delete.form.submitting': 'Processing...',
      'delete.status.successLabel': 'Success:',
      'delete.status.successDefault': 'Your deletion request was processed successfully.',
      'delete.status.errorLabel': 'Error:',
      'delete.status.errorDefault': 'Unable to process the request.',
      'delete.status.networkLabel': 'Network error:',
      'delete.status.networkMessage': 'Unable to reach the server. You can also contact us directly at support@vonyx.app.',
      'delete.s4.title': 'Partial data deletion (without deleting your account)',
      'delete.s4.intro': 'You can delete part of your personal data at any time without deleting your Vonyx account:',
      'delete.s4.li1Html': '<strong>Delete individual events:</strong> In the app, tap any event in your calendar and press the delete icon to permanently remove it from the server and your device.',
      'delete.s4.li2Html': '<strong>Delete shared lists:</strong> In the "My Lists" tab, you can delete any list you own or leave any shared list at any time.',
      'delete.s4.li3Html': '<strong>Disable reminders:</strong> In Settings &gt; Notifications, you can revoke reminder permissions and clear your device tokens.',
      'delete.s4.li4Html': '<strong>Specific request by email:</strong> For selective history removal, email <a href="mailto:support@vonyx.app?subject=Partial%20Data%20Deletion%20Request"><strong>support@vonyx.app</strong></a> specifying your email and the items to erase.',
      'delete.s5.title': 'Support & DPO Contact',
      'delete.s5.intro': 'You may also send any personal data request to our team at the address below:',
      'delete.s5.delay': 'Maximum response time: 48 business hours.',
    },
  };

  function normalizeLang(value) {
    if (!value) return null;
    var lower = String(value).toLowerCase().trim();
    if (lower === 'en' || lower.indexOf('en-') === 0) return 'en';
    if (lower === 'fr' || lower.indexOf('fr-') === 0) return 'fr';
    return null;
  }

  function getInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var fromQuery = normalizeLang(params.get('lang'));
      if (fromQuery) {
        localStorage.setItem(STORAGE_KEY, fromQuery);
        return fromQuery;
      }
    } catch (_) {}

    try {
      var saved = normalizeLang(localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch (_) {}

    var browserLang = normalizeLang(
      (navigator.languages && navigator.languages[0]) || navigator.language
    );
    return browserLang || 'fr';
  }

  function translate(key, lang) {
    var active = lang || root.lang || 'fr';
    var table = DICT[active] || DICT.fr;
    if (Object.prototype.hasOwnProperty.call(table, key)) return table[key];
    return DICT.fr[key] || key;
  }

  function applyLanguage(lang, persist) {
    var safeLang = lang === 'en' ? 'en' : 'fr';
    root.lang = safeLang;
    root.dataset.lang = safeLang;

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, safeLang);
      } catch (_) {}
    }

    var pageKey = root.dataset.page || (document.body && document.body.dataset.page);
    if (pageKey) {
      document.title = translate('meta.' + pageKey + '.title', safeLang);
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', translate('meta.' + pageKey + '.description', safeLang));
      }
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = translate(el.dataset.i18n, safeLang);
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = translate(el.dataset.i18nHtml, safeLang);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      el.setAttribute('placeholder', translate(el.dataset.i18nPlaceholder, safeLang));
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) {
      el.setAttribute('aria-label', translate(el.dataset.i18nAriaLabel, safeLang));
    });

    var toggleBtn = document.getElementById('langToggle');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-label', translate('lang.aria', safeLang));
      toggleBtn.setAttribute('aria-pressed', String(safeLang === 'en'));
      var frSpan = toggleBtn.querySelector('[data-lang-option="fr"]');
      var enSpan = toggleBtn.querySelector('[data-lang-option="en"]');
      if (frSpan && enSpan) {
        frSpan.classList.toggle('is-active', safeLang === 'fr');
        enSpan.classList.toggle('is-active', safeLang === 'en');
      } else {
        toggleBtn.textContent = safeLang === 'fr' ? 'EN' : 'FR';
      }
    }

    document.dispatchEvent(new CustomEvent('vonyx:langchange', { detail: { lang: safeLang } }));
  }

  window.VonyxI18n = {
    t: translate,
    getLang: function () {
      return root.lang === 'en' ? 'en' : 'fr';
    },
    setLang: function (lang) {
      applyLanguage(lang, true);
    },
  };

  var initialLang = getInitialLang();
  root.lang = initialLang;
  root.dataset.lang = initialLang;

  document.addEventListener('DOMContentLoaded', function () {
    applyLanguage(root.dataset.lang || initialLang, false);
    var toggleBtn = document.getElementById('langToggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        var next = root.lang === 'en' ? 'fr' : 'en';
        applyLanguage(next, true);
      });
    }
  });
})();
