# TODO technique – Blasira

Liste priorisée des améliorations techniques avec estimation de difficulté.

**Légende difficulté :**  
- **F** = Facile (quelques heures)  
- **M** = Moyen (1–2 jours)  
- **D** = Difficile (plusieurs jours ou plus)

---

## P0 – Critique / Production

| # | Tâche | Difficulté | Détail |
|---|--------|------------|--------|
| 1 | **Backend API + base de données** | **D** | Remplacer le store React (contexte en mémoire) par une API (Next.js Route Handlers ou backend dédié) et une BDD (ex. Prisma + PostgreSQL). Données persistantes, partagées entre utilisateurs et sessions. |
| 2 | **Authentification réelle** | **D** | Remplacer le mock (mot de passe "password") par une auth sécurisée : hash des mots de passe (bcrypt/argon2), JWT ou sessions, vérification email/SMS (optionnel en phase 1). Intégration possible avec NextAuth ou API maison. |
| 3 | **Protection des routes admin** | **M** | Vérifier le rôle (ex. `user.role === "admin"`) avant d’afficher le layout/pages `/admin/*`. Rediriger les non-admin vers la home ou 403. |
| 4 | **Utilisateurs inscrits visibles dans l’admin** | **M** | La liste des utilisateurs en admin repose sur `MOCK_USERS`. Les comptes créés via inscription (`u_new_*`) doivent être listés (store commun ou API users). |

---

## P1 – Fonctionnel (cahier des charges)

| # | Tâche | Difficulté | Détail |
|---|--------|------------|--------|
| 5 | **Persistance du profil (bio, photo)** | **M** | La modification de la bio sur la page Profil ne persiste pas (pas de mise à jour du user dans AuthContext/store ou API). Ajouter sauvegarde + upload photo optionnel (stockage fichier ou URL). |
| 6 | **Persistance des préférences** | **F** | Sauvegarder préférences (notifications, langue) en localStorage ou via API/compte. |
| 7 | **Règles d’annulation (délai 24 h)** | **F** | Vérifier date/heure du trajet avant d’autoriser l’annulation par le passager (ex. annulation possible seulement si départ dans plus de 24 h). Bloquer ou avertir sinon. |
| 8 | **Trajets récurrents** | **M** | Permettre la création de trajets récurrents (ex. tous les lundis/mercredis). Création en lot ou récurrence dans le modèle de données + UI. |
| 9 | **Passage trajets en "termine"** | **F** | Après la date/heure du trajet, considérer le trajet comme "termine" (calcul côté affichage ou mise à jour dans le store/API). |
| 10 | **Export données RGPD complet** | **F** | Inclure dans l’export JSON les trajets, réservations, messages et avis liés au compte, pas seulement le profil. |
| 11 | **Suppression compte complète** | **M** | Lors de la suppression du compte : invalider les réservations, anonymiser ou supprimer les trajets/messages/avis liés (conformité RGPD). |

---

## P2 – Back-office & modération

| # | Tâche | Difficulté | Détail |
|---|--------|------------|--------|
| 12 | **Logs d’audit admin** | **M** | Enregistrer les actions admin (qui a désactivé un user, modéré un trajet, attribué un badge, etc.) avec date et identifiant. Stockage en BDD ou fichier, consultation dans une page dédiée. |
| 13 | **Modération trajets (refus/suppression avec motif)** | **M** | Permettre à l’admin de refuser ou supprimer un trajet avec un motif enregistré et notifié à l’utilisateur. |
| 14 | **Gestion des contenus (charte, CGU)** | **M** | Page ou formulaire admin pour éditer la charte de confiance et les CGU. Versioning et date de mise à jour recommandés. |
| 15 | **Tableau de bord admin avec données réelles** | **M** | Remplacer les stats mock par des agrégats issus du store ou de l’API (nombre de trajets, utilisateurs, réservations, etc.). |

---

## P3 – UX / UI & accessibilité

| # | Tâche | Difficulté | Détail |
|---|--------|------------|--------|
| 16 | **Skeletons / états de chargement** | **F** | Ajouter des skeletons ou spinners sur les listes (recherche, mes trajets, mes réservations, messages) pendant le chargement. |
| 17 | **Carte sur la recherche** | **M** | Afficher les trajets sur une carte (Leaflet/OpenStreetMap ou équivalent) avec départ/arrivée, optionnel avec filtre géo. |
| 18 | **Accessibilité (WCAG 2.1 AA)** | **M** | Audit et corrections : contrastes, labels, navigation clavier, annonces lecteurs d’écran, focus visible. |
| 19 | **Gestion des erreurs réseau** | **M** | En cas d’API : messages d’erreur clairs, retry, états hors ligne ou timeout. |

---

## P4 – Qualité & DevOps

| # | Tâche | Difficulté | Détail |
|---|--------|------------|--------|
| 20 | **Renommer le projet dans package.json** | **F** | Remplacer `"name": "my-project"` par `"blasira"` (ou nom de repo souhaité). |
| 21 | **README et .env.example** | **F** | README avec prérequis, installation, scripts, variables d’environnement. Fichier `.env.example` listant les variables (API URL, clés, etc.). |
| 22 | **Tests unitaires et e2e** | **M** | Tests des contextes (store, auth), des helpers, et e2e des parcours critiques (inscription, connexion, création trajet, réservation) avec Playwright ou Cypress. |
| 23 | **CI (lint, build, tests)** | **F** | Pipeline GitHub Actions (ou équivalent) : lint, build, tests à chaque push/PR. |

---

## P5 – Évolutions (phase 2)

| # | Tâche | Difficulté | Détail |
|---|--------|------------|--------|
| 24 | **Vérification SMS / email** | **M** | Intégrer un fournisseur d’envoi SMS/email pour la vérification du numéro ou de l’email à l’inscription. |
| 25 | **Réinitialisation mot de passe réelle** | **M** | Lien temporaire (token) envoyé par email/SMS, page de réinitialisation avec nouveau mot de passe et expiration (ex. 1 h). |
| 26 | **Multilingue (Bambara)** | **M** | i18n (ex. next-intl ou react-i18next) avec français par défaut et Bambara. Traductions des libellés principaux. |
| 27 | **Notifications push navigateur** | **M** | Demande de permission et envoi de notifications (rappel trajet, nouveau message) via Web Push API. |
| 28 | **PWA (installable, offline basique)** | **M** | Manifest, service worker pour cache des assets et page d’accueil, optionnellement stratégie offline pour les données. |
| 29 | **Favoris / recherches sauvegardées** | **F** | Sauvegarder des recherches ou trajets favoris (localStorage ou API) et les afficher sur la page d’accueil ou une page dédiée. |
| 30 | **Parrainage (lien / code)** | **M** | Génération de lien ou code d’invitation, suivi des parrainages et métriques dans l’admin. |

---

## Synthèse par priorité

- **P0** : 4 tâches (backend, auth, protection admin, visibilité users inscrits).  
- **P1** : 7 tâches (profil, préférences, annulation, récurrence, statut terminé, RGPD, suppression compte).  
- **P2** : 4 tâches (audit, modération, contenus, dashboard admin).  
- **P3** : 4 tâches (skeletons, carte, a11y, erreurs réseau).  
- **P4** : 4 tâches (nom, README, tests, CI).  
- **P5** : 7 tâches (SMS/email, reset password, i18n, push, PWA, favoris, parrainage).

**Ordre recommandé pour un MVP production :** P0 (1 → 2 → 3 → 4), puis P1 (5, 6, 7, 9, 10, 11), puis P2 et P4 selon la capacité de l’équipe.
