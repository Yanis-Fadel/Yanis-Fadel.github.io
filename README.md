# Portfolio — Yanis Fadel SOMDA

Site personnel bilingue (français / anglais) : présentation, compétences, expérience, projets et contact.

**En ligne :** https://yanis-fadel.github.io

## Fonctionnalités

- Bascule français / anglais (mémorisée) et thème clair / sombre
- Projets filtrables par domaine, avec fiche détaillée (problème, approche, résultats)
- Responsive (mobile, tablette, ordinateur), accessible au clavier
- Aucune dépendance : HTML, CSS et JavaScript natifs

## Structure

```
index.html   structure de la page
style.css    mise en forme
data.js      tout le contenu (liens, projets, expériences…)
main.js      interactions
assets/      CV en PDF
```

## Mettre à jour le contenu

Tout se modifie dans `data.js` :

- **Ajouter un lien** (LinkedIn, Kaggle…) : une ligne dans `LINKS`
- **Ajouter un projet** : un bloc dans `PROJECTS` (copier un projet existant)
- **Ajouter une certification / attestation** : un bloc dans `CERTIFICATIONS` (modèle en commentaire), fichier éventuel dans `assets/certifs/`. La section s'affiche automatiquement dès qu'il y en a une.
- **Changer le CV** : remplacer `assets/CV_Yanis_Fadel_SOMDA.pdf`

## Lancer en local

```bash
python -m http.server 8000
```

puis ouvrir http://localhost:8000.
