# Tizi Ana

Une appli personnelle, en français, pensée pour le téléphone : journal des repas avec menus de la semaine et liste de courses,
tâches à barrer, carnet de chansons avec rendez-vous création, et une tournée de sept salles qui avance avec la régularité.

- Elle s'installe sur l'écran d'accueil du téléphone (Chrome, menu ⋮, « Ajouter à l'écran d'accueil ») et fonctionne sans réseau.
- Tout ce qui est noté reste sur le téléphone : rien n'est envoyé ni gardé en ligne. Une sauvegarde s'exporte depuis les réglages.
- Aucune donnée personnelle dans ce dépôt : ni poids, ni taille, ni objectif. Ils se saisissent dans l'appli, sur le téléphone.

## Ce que contient ce dépôt

- À la racine : l'appli telle qu'elle est servie (`index.html`, `app.js`, `sw.js`, polices, icônes, images).
- `source/` : les sources lisibles et le script d'assemblage (`node build.mjs`).
- `.github/workflows/rappels.yml` : l'envoi programmé qui réveille l'appli pour ses rappels (eau, rendez-vous création).
  Il ne contient aucun texte ni aucune donnée : c'est le téléphone qui choisit le message.

## Origine

Le socle (journal des repas, menus, courses, horaires, sauvegarde, rappels) est repris de l'appli Rang S, puis adapté.
Icônes d'interface : Lucide (licence ISC). Polices : Outfit, Fredoka, Fraunces et Poppins (licence OFL).
Valeurs nutritionnelles : table Ciqual de l'Anses.
