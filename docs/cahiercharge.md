Cahier des Charges - Plateforme de Covoiturage "Blasira"

1. Présentation Générale du Projet
Nom du projet : Blasira
Type : Plateforme web et mobile de covoiturage communautaire

Objectif : Offrir une solution simple, sécurisée et économique pour la mobilité des étudiants au Mali via une plateforme de mise en relation conducteur/passager.

2. Objectifs du Cahier des Charges
•	Définir clairement les besoins fonctionnels et techniques de la plateforme Blasira.
•	Encadrer le développement du projet (délai, périmètre, livrables).
•	Permettre aux développeurs de concevoir un outil évolutif, intuitif, sécurisé et adapté aux réalités locales.
•	Préciser les contraintes techniques et les attentes UX/UI.

3. Fonctionnalités attendues

a. Front-End (Utilisateurs Web et Mobile)

**Authentification et compte**
•	Création de compte et connexion (vérification SMS/numéro de téléphone). Un même compte peut être conducteur et/ou passager ; le statut conducteur est activé après validation (documents si exigé par la politique).
•	Récupération de mot de passe : lien « Mot de passe oublié » par SMS ou email ; réinitialisation sécurisée (lien temporaire, expiration 1 h).
•	Déconnexion : action explicite depuis le profil ou le menu ; suppression du token côté client.
•	Rôles : distinction explicite conducteur / passager ; processus pour devenir conducteur (option « Proposer des trajets », acceptation de la charte conducteur, vérification éventuelle).

**Trajets**
•	Création d'un trajet : départ, destination, date, heure, prix, type (moto ou voiture). Nombre de places : moto 1 passager, voiture 2 à 4 places selon saisie du conducteur.
•	Point de rencontre : lieu précis de prise en charge (adresse ou point de repère) ; départ/destination centrés sur universités du Mali, villes et quartiers (voir annexe).
•	Édition et suppression de trajet : le conducteur peut modifier (date, heure, prix, nombre de places, point de rencontre) ou supprimer un trajet tant qu'aucune réservation confirmée n'existe ; au-delà, annulation selon règles métier (voir 3.d).
•	Trajets récurrents (option phase 1 ou 2) : possibilité de créer un trajet régulier (ex. tous les lundis et mercredis) pour faciliter les trajets domicile–campus ; création en lot ou récurrence configurable.
•	Statuts de trajet côté utilisateur : à_venir, complet (plus de places), terminé, annulé ; affichage clair dans la liste et le détail.
•	Recherche de trajets disponibles (filtres : prix, université, date, quartier, type). Affichage optionnel sur une carte (géolocalisation départ/arrivée, itinéraire) à prévoir ou exclure explicitement en phase 1.

**Réservations**
•	Réservation d'un trajet et confirmation par le conducteur.
•	Demandes en attente : le conducteur dispose d'une vue par trajet listant les demandes (en_attente, acceptée, refusée) avec actions Accepter / Refuser ; le passager voit le statut de sa demande (en_attente, confirmée, refusée, annulée).
•	Statuts de réservation : en_attente, confirmée, refusée, annulée ; feedback immédiat (toast / message) après action.
•	Paiement : hors scope phase 1 – règlement en espèces entre utilisateurs ; phase 2 : intégration mobile money / paiement en ligne à documenter.
•	Annulation et remboursement : voir règles métier (section 3.d).

**Profil et préférences**
•	Système de messagerie privée entre conducteur et passager (contexte d'une réservation ou trajet commun).
•	Notifications utilisateurs : rappel de trajet, nouveau message, confirmation de réservation, alerte sécurité ou annulation (push et/ou email/SMS) ; paramétrables via Préférences.
•	Gestion du profil : photo, bio, historique détaillé (trajets passés, à venir, réservations annulées, demandes en attente), notes et recommandations.
•	Préférences : activation/désactivation des canaux (push, email, SMS) ; langue par défaut ; confidentialité du profil (ex. affichage limité du numéro).
•	Favoris / recherches sauvegardées (phase 1 ou 2) : sauvegarder une recherche récurrente ou un trajet favori pour accès rapide.
•	RGPD : export des données personnelles et suppression du compte avec effacement des données ; accès depuis le profil (« Mes données », « Supprimer mon compte »).
•	Parrainage (optionnel) : lien ou code d'invitation pour inviter de nouveaux utilisateurs ; métriques côté back-office.
•	Avis et notation après chaque trajet (une notation par partie et par trajet).
•	Interface responsive (mobile first, tablette, desktop).
•	Multilingue : Français obligatoire ; Bambara en option future.

b. Back-Office (Administrateurs)
•	Gestion des utilisateurs : vérification, désactivation, statistiques ; consultation du profil et de l'historique.
•	Attribution des badges : écran ou workflow dédié pour attribuer « Étudiant vérifié » et « Conducteur confirmé » après vérification des pièces ou critères définis ; historique des attributions.
•	Modération des trajets proposés (validation, refus, suppression avec motif).
•	Tableau de bord : indicateurs (nombre de trajets, utilisateurs actifs, réservations, tendances) ; graphiques et exports si besoin.
•	Gestion des incidents signalés (signalements de comportement, retards, etc.) : consultation, traitement, clôture, notification à l'utilisateur concerné.
•	Envoi de notifications ciblées (promotions, rappels, alertes sécurité).
•	Logs et audit : traçabilité des actions admin (qui a désactivé un utilisateur, modéré un trajet, attribué un badge, etc.) avec date et identifiant ; conservation selon politique de rétention.
•	Gestion des contenus : édition des textes légaux et de la charte de confiance (CGU, politique de confidentialité, charte) ; versioning et date de mise à jour.


c. Communauté & Sécurité
•	Vérification d'identité : photo, email institutionnel (ou pièce étudiante), téléphone ; processus décrit ci‑dessous.
•	Processus « Étudiant vérifié » : l'utilisateur fournit un email institutionnel (@établissement) ou uploade une pièce (carte étudiante, attestation) ; validation manuelle par l'admin ou automatique si email reconnu dans une liste d'établissements ; badge attribué depuis le back-office.
•	Processus « Conducteur confirmé » : acceptation de la charte conducteur, vérification d'identité (photo, téléphone), éventuellement pièce d'identité ; validation manuelle par l'admin ; attribution du badge depuis le back-office ; délai de traitement à définir (ex. 48 h ouvrées).
•	Badge "Étudiant vérifié" ou "Conducteur confirmé" : affichage sur le profil et en contexte (liste trajets, réservation) pour renforcer la confiance.
•	Système de signalement de comportements (trajet, utilisateur, motif) ; traitement et suivi dans le back-office.
•	Charte de confiance à accepter lors de l'inscription ; version à jour gérée dans le back-office.
•	Support utilisateur intégré : chat ou formulaire de contact ; suivi des demandes côté admin.


d. Règles métier – Annulation et remboursement
•	Annulation par le passager : possible tant que le conducteur ne l'a pas refusée ; après confirmation, annulation possible jusqu'à X heures avant l'heure de départ (ex. 24 h) sans pénalité côté plateforme ; au-delà, à définir (avertissement, blocage temporaire après N annulations répétées).
•	Annulation par le conducteur : possible ; notification immédiate aux passagers confirmés ; à définir : délai minimal (ex. 24 h avant) et éventuelle pénalité ou dégradation de réputation en cas d'annulations répétées.
•	Remboursement : phase 1 (paiement hors plateforme) : aucun remboursement in-app ; les utilisateurs gèrent entre eux. Phase 2 (paiement in-app) : politique à documenter (remboursement intégral sous X h, partiel, frais, etc.).

4. Périmètre et exclusions
•	Périmètre géographique : Mali (extension à d'autres pays possible en phase ultérieure).
•	Phase 1 (MVP) : plateforme web responsive ; application mobile native hors scope ou report en phase 2 (PWA possible en alternative).
•	Paiement in-app : hors scope en phase 1 sauf décision contraire ; règlement entre utilisateurs (espèces ou hors plateforme).
•	Géolocalisation / carte : à inclure en phase 1 ou 2 selon moyens ; si exclu, le préciser explicitement.
•	Multilingue : Français obligatoire ; Bambara en option future.

5. Contraintes techniques
•	Stack : à définir (ex. front React/Next.js ou équivalent, back Node/Express ou équivalent, base de données PostgreSQL ou équivalent, hébergement adapté au contexte Mali).
•	APIs externes : fournisseur SMS pour vérification téléphone ; optionnel : cartes (OpenStreetMap/Leaflet ou fournisseur local).
•	Contraintes réseau et équipement : connexion parfois limitée au Mali ; interface légère, cache possible, temps de chargement maîtrisés.
•	Sécurité : HTTPS obligatoire, authentification robuste, protection des données personnelles (RGPD / bonnes pratiques locales).

6. Spécifications techniques (orientations)
•	Architecture : client web (responsive), API backend, base de données ; séparation back-office et front utilisateur.
•	Modèle de données principal : utilisateurs (profil, rôles, vérification, préférences), trajets (départ, destination, date, heure, prix, type, places, point de rencontre, statut, récurrence optionnelle), réservations (statut, conducteur, passager), messages (conversations privées), avis/notations, signalements, logs d'audit admin.
•	APIs internes : authentification, CRUD trajets, recherche/filtres, réservations, messagerie, avis, signalements ; back-office : gestion utilisateurs, modération, indicateurs, notifications.
•	Sécurité et conformité : mots de passe hashés, tokens (JWT ou équivalent), pas de stockage de données de paiement en phase 1 si hors scope ; information des utilisateurs sur les données collectées.

7. Planning et délais
•	Phases à définir selon calendrier projet (ex. Phase 1 MVP : inscription, trajets, recherche, réservation, messagerie, profil, avis, back-office de base – Phase 2 : notifications push, géolocalisation, évolutions paiement, multilingue Bambara).
•	Jalons et dates cibles à renseigner par le maître d'ouvrage (ex. livraison MVP, mise en production, formation admin).

8. Livrables
•	Code source de l'application (front et back), versionné et documenté.
•	Back-office opérationnel (gestion utilisateurs, modération trajets, tableau de bord, incidents, notifications ciblées).
•	Documentation technique (installation, déploiement, utilisation back-office).
•	Déploiement sur un environnement défini (hébergement).
•	Formation des administrateurs à l'utilisation du back-office (optionnel mais recommandé).

9. Maquettes et attentes UX/UI
•	Référence à des wireframes ou maquettes (à joindre en annexe ou lien) pour les écrans principaux : inscription/connexion, mot de passe oublié, recherche trajets, détail trajet, réservation, demandes en attente (conducteur), messagerie, profil, préférences, Mes données / suppression compte, écrans back-office.
•	Charte graphique : couleurs, typographies, composants réutilisables (boutons, cartes trajet, formulaires, toasts, états vides) pour cohérence et accessibilité (contraste, taille de touch targets sur mobile).
•	Principes UX : (1) Mobile first et parcours courts (réduction des étapes pour inscription, création de trajet, réservation) ; (2) Feedback immédiat sur chaque action (succès, erreur, chargement) ; (3) États vides et erreurs explicites (message clair, action suggérée) ; (4) Hiérarchie visuelle claire (titres, sous-titres, CTA mis en avant) ; (5) Confirmation pour actions destructives (suppression compte, annulation réservation).
•	États d'interface : chargement (skeleton ou spinner), vide (aucun trajet, aucune demande), erreur (message + retry), succès (toast ou message de confirmation).
•	Accessibilité : respect des contrastes (WCAG 2.1 niveau AA si possible), champs de formulaire labellisés, navigation au clavier et lecteurs d'écran pris en compte.

10. Critères d'acceptation (exemples)
•	Connexion : un utilisateur peut s'inscrire avec téléphone et recevoir une vérification SMS ; connexion possible sous 2 minutes dans des conditions normales.
•	Mot de passe oublié : l'utilisateur peut demander une réinitialisation par SMS ou email et réinitialiser son mot de passe via un lien temporaire (expiration 1 h).
•	Création de trajet : le conducteur peut créer un trajet avec tous les champs obligatoires (départ, destination, date, heure, prix, type, nombre de places, point de rencontre) et le trajet apparaît en recherche avec statut à_venir.
•	Édition / suppression de trajet : le conducteur peut modifier ou supprimer un trajet sans réservation confirmée ; comportement conforme aux règles 3.d si réservations existantes.
•	Réservation : le passager peut réserver une place ; le conducteur reçoit la demande, voit la liste des demandes en attente et peut accepter ou refuser ; la réservation passe en confirmée ou refusée avec feedback immédiat pour les deux parties.
•	Messagerie : échange de messages privés entre conducteur et passager d'une réservation.
•	Avis : après un trajet effectué, les deux parties peuvent noter et commenter une seule fois.
•	Profil et préférences : l'utilisateur peut consulter son historique détaillé, modifier ses préférences de notifications et sa langue.
•	RGPD : l'utilisateur peut exporter ses données et demander la suppression de son compte ; les données sont effacées dans les délais définis.
•	Back-office : l'administrateur peut désactiver un utilisateur, attribuer les badges Étudiant vérifié / Conducteur confirmé, modérer un trajet, consulter le tableau de bord, gérer les signalements et consulter les logs d'audit.

11. Glossaire
•	Trajet : offre de covoiturage créée par un conducteur (départ, destination, date, heure, prix, type de véhicule, nombre de places, point de rencontre). Statuts : à_venir, complet, terminé, annulé.
•	Réservation : demande d'une place dans un trajet par un passager, validée ou refusée par le conducteur. Statuts : en_attente, confirmée, refusée, annulée.
•	Point de rencontre : lieu précis de prise en charge (adresse ou point de repère) pour le départ ou l'arrivée d'un trajet.
•	Conducteur confirmé : utilisateur ayant le droit de proposer des trajets et ayant satisfait aux critères de vérification (identité, charte) ; badge attribué depuis le back-office.
•	Étudiant vérifié : utilisateur dont le statut étudiant a été vérifié (email institutionnel ou pièce) ; badge attribué depuis le back-office.
•	Charte de confiance : document à accepter lors de l'inscription définissant les règles de comportement sur la plateforme ; éditable dans le back-office.
•	Badge : indicateur visuel sur le profil (Étudiant vérifié, Conducteur confirmé).
•	Signalement : action par laquelle un utilisateur signale un comportement ou un incident lié à un trajet ou un utilisateur.
•	Back-office : interface d'administration réservée aux administrateurs (gestion utilisateurs, attribution des badges, modération, indicateurs, incidents, notifications, logs, contenus).
•	Logs / audit : enregistrement des actions des administrateurs (qui, quoi, quand) pour traçabilité et conformité.

**Annexe – Référentiel des lieux (universités du Mali, publiques et privées confondues)**  
La logique « lieu » de la plateforme privilégie les **universités et établissements d'enseignement supérieur du Mali** comme points de départ/destination (ex. trajets domicile–campus, campus–campus). La liste ci-dessous, établie à partir de sources ouvertes (réforme 2011, ministère, répertoires), est indicative ; une liste officielle à jour doit être obtenue auprès du Ministère de l'Enseignement Supérieur et de la Recherche Scientifique du Mali.

**Universités publiques (Bamako – ex Université de Bamako, réforme 2011)**  
• USTTB – Université des Sciences, des Techniques et des Technologies de Bamako  
• ULSHB – Université des Lettres et des Sciences Humaines de Bamako  
• USJPB – Université des Sciences Juridiques et Politiques de Bamako  
• USJPG – Université des Sciences Sociales et de Gestion de Bamako  

**Autres établissements publics**  
• Université de Ségou  
• ENSUP – École Normale Supérieure (Bamako)  
• ENI-ABT – École Nationale d'Ingénieurs Abderhamane Baba Touré (Bamako)  
• IPR/IFRA – Institut Polytechnique Rural de formation et de recherche appliquée (Katibougou, région de Koulikoro)  
• ISFRA – Institut Supérieur de Formation et de Recherche Appliquée  
• IUG – Institut Universitaire de Gestion (Bamako)  
• INFSS – Institut National de Formation en Sciences de la Santé (Bamako et annexes régionales)  

**Exemples d'établissements privés reconnus**  
• IAM – Institut Africain de Management (Bamako)  
• UFHOB-Mali – Université Félix Houphouët Boigny Mali  
• ESIAU – École Supérieure d'Ingénierie d'Architecture et d'Urbanisme  
• ESG – École Supérieure de Gestion  
• ESGIC – École Supérieure de Gestion d'Informatique et de Comptabilité  
• CESIGEM – Centre d'Études Supérieures en Informatique, Gestion et Marketing  
• CUMBU – Centre Universitaire Mandé Bukari  
• École Dentaire de Bamako  
• CFBF – Centre de Formation en Banque et Micro Finance  

Les **villes et quartiers** (ex. Bamako, Ségou, quartiers de Bamako) restent utilisables comme lieux pour les trajets (domicile, gare, etc.).
