# Snake (Jeu du Serpent)

Implémentation classique du jeu **Snake** en JavaScript natif (Vanilla JS) utilisant l'API **HTML5 Canvas**.

## Aperçu et fonctionnalités

- **Rendu graphique via HTML5 Canvas** : grille de 30 × 20 cases (900 × 600 px) générée dynamiquement en JavaScript.
- **Mécaniques de jeu complètes** :
  - Déplacement fluide du serpent à intervalle régulier (100 ms).
  - Apparition aléatoire des pommes avec vérification anti-chevauchement sur le corps du serpent.
  - Croissance du serpent et incrémentation du score en temps réel affiché en filigrane.
  - Détection des collisions avec les bordures du terrain et avec le propre corps du serpent.
- **Rejouabilité immédiate** : écran *Game Over* avec redémarrage instantané via la touche `Espace`.

## Commandes

| Touche | Action |
| :--- | :--- |
| `⬆️` `⬇️` `⬅️` `➡️` | Diriger le serpent (demi-tour direct bloqué) |
| `Espace` | Relancer une nouvelle partie |

## Structure du projet

```text
snake/
├── index.html
├── script.js
└── README.md
```

## Lancer le jeu en local

Aucune installation ni dépendance requise :

1. Cloner ou télécharger ce dépôt.
2. Ouvrir le fichier `index.html` dans votre navigateur web
